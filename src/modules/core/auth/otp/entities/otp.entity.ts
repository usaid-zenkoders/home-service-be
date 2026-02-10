// Type-orm Imports
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

// Enums
import { OTP_REASON_ENUM } from "src/types/otp/otp.enum";
import { ACCOUNT_ROLE } from "src/types/common";

@Entity("otps")
export class OtpEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Index({
    unique: false,
  })
  @Column({ type: "varchar" })
  email: string;

  @Index({
    unique: false,
  })
  @Column({ type: "enum", enum: ACCOUNT_ROLE, name: "generated_for" })
  generatedFor: ACCOUNT_ROLE;

  @Index({
    unique: false,
  })
  @Column({ type: "int" })
  code: number;

  @Column({ type: "varchar", enum: OTP_REASON_ENUM })
  reason: string;

  @Index({
    unique: false,
  })
  @Column({ type: "boolean", default: false, name: "is_used" })
  isUsed: boolean;

  @Index({
    unique: false,
  })
  @Column({ type: "timestamptz", name: "expires_at" })
  expiresAt: Date;

  @CreateDateColumn({
    name: "created_at",
    nullable: false,
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: "updated_at",
    nullable: true,
  })
  updatedAt: Date;
}
