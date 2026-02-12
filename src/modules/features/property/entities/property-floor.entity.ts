import { BaseEntity } from "src/database/base-entity";
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  Relation,
} from "typeorm";
import { PropertyEntity } from "./property.entity";
import { PropertySpaceEntity } from "../property-space/entities/property-space.entity";

@Entity("property_floor")
export class PropertyFloorEntity extends BaseEntity {
  @Column({ type: "text" })
  name: string;

  @Column({ type: "uuid", name: "property_id" })
  propertyId: string;

  @ManyToOne(() => PropertyEntity, (property) => property.floors, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "property_id", referencedColumnName: "id" })
  property: Relation<PropertyEntity>;

  @OneToMany(
    () => PropertySpaceEntity,
    (propertySpace) => propertySpace.floor,
    {
      onDelete: "CASCADE",
    },
  )
  spaces: Relation<PropertySpaceEntity[]>;
}
