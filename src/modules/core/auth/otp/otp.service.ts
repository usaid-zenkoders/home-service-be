import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { MoreThan, Not, Repository } from "typeorm";

// Services

// Entities
import { OtpEntity } from "./entities/otp.entity";

// Email Templates

// Utils
import { generateOTP, NUMERICAL_OTP } from "src/utils/otp";

// Enums
import { ACCOUNT_ROLE, IResponse } from "src/types/common";
import { MAIL_REASON_ENUM, OTP_REASON_ENUM } from "src/types/otp/otp.enum";
// import { AdminDALService } from "../../admin-dal/admin-dal.service";
// import { UsersService } from "../../users/users.service";
import { otpVerificationTemplate } from "src/modules/features/mail/template/otp-verification";
import { passwordResetTemplate } from "src/modules/features/mail/template/password-reset";
import { MailService } from "src/modules/features/mail/mail.service";
import { OTP_EXPIRES_AT } from "src/utils/constants";
import { OtpRepository } from "./repository/otp.repository";
import { EventEmitter2, OnEvent } from "@nestjs/event-emitter";
import {
  InternalEventPayloads,
  InternalEvents,
} from "src/types/events/internal-events";
import { RequestOTPDTO } from "./dtos/request-otp.dto";
import { AdminRepository } from "src/modules/features/admin/repository/admin.repository";
import { AdminService } from "src/modules/features/admin/admin.service";

@Injectable()
export class OtpService {
  constructor(
    private readonly otpRepository: OtpRepository,
    private readonly eventEmitter: EventEmitter2,
    private readonly adminService: AdminService,
    // private readonly userService: any,
  ) {}

  /**
   * @description Creates an OTP Record in Database
   * @param {{email: string;reason: OTP_REASON_ENUM;role: ACCOUNT_ROLE;}} params
   * @returns {Promise<number>}
   */
  private async create({
    email,
    reason,
    generatedFor,
  }: {
    email: string;
    reason: OTP_REASON_ENUM;
    generatedFor: ACCOUNT_ROLE;
  }): Promise<OtpEntity> {
    const newOtpCode: number = generateOTP({
      length: 6,
      options: NUMERICAL_OTP,
    }) as number;

    try {
      return await this.otpRepository.create({
        email,
        reason,
        generatedFor,
        code: newOtpCode,
        expiresAt: OTP_EXPIRES_AT,
      });
    } catch (error) {
      Logger.error("[OtpService] [create] [Save OTP]", error);
      throw new HttpException(
        "Internal Server Error",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async otpCreation(
    email: string,
    reason: OTP_REASON_ENUM,
    generatedFor: ACCOUNT_ROLE,
  ): Promise<{ message: string; success: boolean }> {
    try {
      const { code } = await this.create({
        email,
        reason,
        generatedFor,
      });

      const mailPayload: InternalEventPayloads[InternalEvents.SEND_MAIL] = {
        subject: MAIL_REASON_ENUM.OTP_VERIFICATION,
        html:
          reason === OTP_REASON_ENUM.FORGOT_PASSWORD
            ? passwordResetTemplate(code)
            : otpVerificationTemplate(code),
        to: email,
      };
      const otpMarkedAsUsedPayload: InternalEventPayloads[InternalEvents.OTP_MARKED_AS_USED] =
        {
          email,
          reason,
          generatedFor,
          exceptCode: code,
        };

      this.eventEmitter.emit(InternalEvents.SEND_MAIL, mailPayload);
      this.eventEmitter.emit(
        InternalEvents.OTP_MARKED_AS_USED,
        otpMarkedAsUsedPayload,
      );

      return {
        message: "An OTP Code has been sent to your email",
        success: true,
      };
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }

  @OnEvent(InternalEvents.OTP_MARKED_AS_USED)
  async handleOtpMarkedAsUsedEvent(
    eventData: InternalEventPayloads[InternalEvents.OTP_MARKED_AS_USED],
  ) {
    const { email, reason, generatedFor, exceptCode } = eventData;
    Logger.log(`Deleting old OTPs for ${email} except code ${exceptCode}`);
    try {
      await this.otpRepository.hardDeleteMany({
        email,
        reason,
        generatedFor: generatedFor as ACCOUNT_ROLE,
        isUsed: false,
        code: Not(exceptCode),
      });
    } catch (error) {
      Logger.error("[OtpService] [handleOtpMarkedAsUsedEvent]", error);
    }
  }

  async send(payload: RequestOTPDTO): Promise<IResponse> {
    try {
      let result;

      const { email, reason, role } = payload;

      switch (role) {
        case ACCOUNT_ROLE.ADMIN:
          await this.adminService.findOneByEmailOrThrow(email);

          result = await this.otpCreation(email, reason, role);
          return result;

        // case ACCOUNT_ROLE.HOME_OWNER:
        // case ACCOUNT_ROLE.SERVICE_PROVIDER:
        //   const orgFound = await this.userService.get({
        //     where: { email },
        //     select: { id: true, email: true },
        //   });

        //   if (!orgFound) {
        //     throw new HttpException(
        //       "This email is not associated with any organization",
        //       HttpStatus.BAD_REQUEST,
        //     );
        //   }

        //   result = await this.otpCreation(email, reason, role);
        //   return result;

        default:
          throw new HttpException("Invalid role", HttpStatus.FORBIDDEN);
      }
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }

  /**
   * @description Verify an OTP Code, can also mark it as used.
   * @param {{ otpCode: number; email: string; type: OTP_REASON_ENUM; markAsUsed: boolean; }} params
   * @returns {Promise<IResponse>}
   */
  async verify({
    code,
    email,
    reason,
    generatedFor,
    markAsUsed,
  }: {
    code: number;
    email: string;
    reason: OTP_REASON_ENUM;
    generatedFor: ACCOUNT_ROLE;
    markAsUsed: boolean;
  }): Promise<IResponse> {
    let otpRecord;

    try {
      otpRecord = await this.otpRepository.findOneOrFail({
        where: {
          code,
          email,
          reason,
          generatedFor,
          isUsed: false,
        },
      });
    } catch (error) {
      console.log(error);
      throw new BadRequestException("Invalid OTP Code.");
    }

    const currentTime = new Date().getTime();
    const expiry_date = new Date(otpRecord.expiresAt).getTime();

    if (currentTime > expiry_date) {
      Logger.log(`OTP Code Expired: ${code} :: ${email}`);
      throw new BadRequestException("OTP Code has been expired.");
    }

    if (markAsUsed) {
      try {
        await this.otpRepository.update(otpRecord.id, { isUsed: true });
      } catch (error) {
        Logger.error("[OtpService] [verify] [Mark OTP As Used]", error);
        throw new HttpException(
          "Internal Server Error",
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }

    return { success: true, message: "OTP verified successfully" };
  }
}
