// Nest JS
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { OnEvent } from "@nestjs/event-emitter";

import * as nodemailer from "nodemailer";
import {
  InternalEventPayloads,
  InternalEvents,
} from "src/types/events/internal-events";

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: this.configService.getOrThrow("mail.email"),
        pass: this.configService.getOrThrow("mail.password"),
      },
    });
  }

  @OnEvent(InternalEvents.SEND_MAIL)
  async sendMail(
    eventData: InternalEventPayloads[InternalEvents.SEND_MAIL],
  ): Promise<boolean> {
    try {
      const { to, subject, html } = eventData;
      let from = eventData.from;

      if (!from) from = process.env.SMTP_EMAIL || process.env.SMTP_USER;

      await this.transporter.sendMail({
        from,
        to,
        subject,
        html,
      });

      this.logger.log(
        `[MailService] [sendMail] Email sent to ${to} with subject: ${subject}`,
      );

      return true;
    } catch (error) {
      this.logger.log(error);
      return false;
    }
  }
}
