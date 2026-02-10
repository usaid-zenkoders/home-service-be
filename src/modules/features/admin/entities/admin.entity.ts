import { BaseEntity } from "src/database/base-entity";
import { Column, Entity, Index } from "typeorm";

@Entity("admin")
export class AdminEntity extends BaseEntity {
  @Index({ unique: true })
  @Column({ type: "varchar", unique: true })
  email: string;

  @Column({ type: "varchar" })
  password: string;
}
