import { BaseEntity } from "src/database/base-entity";
import { ACCOUNT_ROLE } from "src/types/common";
import { PROPERTY_TYPE_ENUM } from "src/types/property/enums";
import { Column, Entity, Index, OneToMany, Relation } from "typeorm";
import { PropertyFloorEntity } from "./property-floor.entity";
import { PropertySpaceEntity } from "../property-space/entities/property-space.entity";

@Entity("property")
export class PropertyEntity extends BaseEntity {
  @Column({ unique: true, type: "text" })
  name: string;

  @Column({ type: "enum", enum: PROPERTY_TYPE_ENUM })
  type: PROPERTY_TYPE_ENUM;

  @Column({ type: "text", nullable: true })
  otherType: string;

  @Column({ type: "text", nullable: true, name: "matterport_link" })
  matterportLink: string;

  @Column({ type: "int4", name: "square_footage" })
  squareFootage: number;

  @Column({ type: "int4", default: 0 })
  bedroom: number;

  @Column({ type: "int4", default: 0 })
  bathroom: number;

  @Column({ type: "text" })
  address: string;

  @Column({ type: "text" })
  country: string;

  @Column({ type: "text" })
  city: string;

  @Column({ type: "text", nullable: true })
  zipcode: string;

  @Column({ type: "text", nullable: true })
  createdBy: string;

  @Index()
  @Column({ type: "enum", enum: ACCOUNT_ROLE, default: ACCOUNT_ROLE.ADMIN })
  createdByRole: ACCOUNT_ROLE;

  @OneToMany(
    () => PropertyFloorEntity,
    (propertyFloor) => propertyFloor.property,
  )
  floors: Relation<PropertyFloorEntity[]>;

  @OneToMany(
    () => PropertySpaceEntity,
    (propertySpace) => propertySpace.property,
  )
  spaces: Relation<PropertySpaceEntity[]>;
}
