import { BaseEntity } from "src/database/base-entity";
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  Relation,
} from "typeorm";
import { PropertyFloorEntity } from "../../entities/property-floor.entity";
import { PropertyEntity } from "../../entities/property.entity";

@Entity("property_space")
export class PropertySpaceEntity extends BaseEntity {
  @Column({ type: "text" })
  name: string;

  @Column({ type: "uuid", name: "property_id" })
  propertyId: string;

  @Column({ type: "uuid", name: "parent_space_id", nullable: true })
  parentSpaceId: string;

  @Column({ type: "int4", name: "order_index" })
  orderIndex: number;

  // Parent
  @ManyToOne(() => PropertySpaceEntity, (space) => space.subSpaces, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "parent_space_id" })
  parentSpace: Relation<PropertySpaceEntity>;

  // Children
  @OneToMany(() => PropertySpaceEntity, (space) => space.parentSpace)
  subSpaces: Relation<PropertySpaceEntity[]>;

  @ManyToOne(() => PropertyEntity, (property) => property.spaces)
  @JoinColumn({ name: "property_id", referencedColumnName: "id" })
  property: Relation<PropertyEntity>;

  @Column({ type: "uuid", name: "floor_id" })
  floorId: string;

  @ManyToOne(() => PropertyFloorEntity, (propertyFloor) => propertyFloor.spaces)
  @JoinColumn({ name: "floor_id", referencedColumnName: "id" })
  floor: Relation<PropertyFloorEntity>;
}
