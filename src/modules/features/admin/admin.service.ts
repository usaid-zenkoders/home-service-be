import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from "@nestjs/common";
import { AdminRepository } from "./repository/admin.repository";
import { IResponse } from "src/types/common";
import { AdminEntity } from "./entities/admin.entity";
import { DeepPartial } from "typeorm";
import { hashPassword } from "src/utils/hashing/bcrypt";
import { sanitize } from "src/utils/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import {
  InternalEventPayloads,
  InternalEvents,
} from "src/types/events/internal-events";
import { MAIL_REASON_ENUM } from "src/types/otp/otp.enum";

import { adminInviteTemplate } from "../mail/template/new-admin";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);
  constructor(
    private readonly adminRepository: AdminRepository,
    private readonly configService: ConfigService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async findOneByEmailOrThrow(email: string): Promise<AdminEntity> {
    try {
      const admin = await this.adminRepository.findOneOrFail({
        where: { email },
      });
      return admin;
    } catch (error) {
      this.logger.log(`Admin with email ${email} not found: ` + error);
      throw new NotFoundException(`Admin with email ${email} does not exist`);
    }
  }

  async seed(data: DeepPartial<AdminEntity>): Promise<IResponse<AdminEntity>> {
    try {
      const adminExist = await this.adminRepository.findOne({
        where: { email: data.email },
      });

      if (adminExist) {
        return {
          message: "Admin already exists",
          success: true,
          data: sanitize(adminExist),
        };
      }

      const hashedPassword = hashPassword(data.password as string);

      const admin = await this.adminRepository.create({
        ...data,
        password: hashedPassword,
      });

      const mailPayload: InternalEventPayloads[InternalEvents.SEND_MAIL] = {
        subject: MAIL_REASON_ENUM.WELCOME_ADMIN,
        html: adminInviteTemplate(
          admin.email,
          this.configService.getOrThrow("ADMIN_DASHBOARD_URL"),
        ),
        to: data.email as string,
      };

      this.eventEmitter.emit(InternalEvents.SEND_MAIL, mailPayload);

      return {
        message: "Admin created successfully",
        success: true,
        data: sanitize(admin),
      };
    } catch (error) {
      this.logger.log("Error in creating admin: " + error);
      throw new InternalServerErrorException("Error in creating admin ");
    }
  }
}
