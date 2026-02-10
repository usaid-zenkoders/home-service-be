export enum InternalEvents {
  SEND_MAIL = "send_email",
  OTP_MARKED_AS_USED = "otp_marked_as_used",
}

export interface SendMailEventPayload {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export interface OtpMarkedAsUsedEventPayload {
  email: string;
  reason: string;
  generatedFor: string;
  exceptCode: number;
}
export interface InternalEventPayloads {
  [InternalEvents.SEND_MAIL]: SendMailEventPayload;
  [InternalEvents.OTP_MARKED_AS_USED]: OtpMarkedAsUsedEventPayload;
}
