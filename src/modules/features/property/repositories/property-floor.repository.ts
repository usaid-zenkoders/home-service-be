import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { BaseRepositoryService } from "src/database/repository/base-service";
import { ILike, In, Repository } from "typeorm";
import { PropertyFloorEntity } from "../entities/property-floor.entity";

@Injectable()
export class PropertyFloorRepository extends BaseRepositoryService<PropertyFloorEntity> {
  constructor(
    @InjectRepository(PropertyFloorEntity)
    private readonly propertyFloorRepo: Repository<PropertyFloorEntity>,
  ) {
    super(propertyFloorRepo, PropertyFloorEntity.name);
  }

  async findbyNameOrThrow(name: string, propertyId: string) {
    const floorExist = await this.findOne({
      where: { name: ILike(name), propertyId },
      select: { id: true, name: true },
    });
    if (floorExist) {
      throw new ConflictException(
        `Floor with name ${floorExist.name} already exist in this property`,
      );
    }
    return;
  }
  async findManybyNameOrThrow(names: string[], propertyId: string) {
    const floorsExist = await this.findAll({
      where: { name: In(names), propertyId },
      select: { id: true, name: true },
    });

    if (floorsExist.length > 0) {
      // Collect all existing names
      const existingNames = floorsExist.map((f) => f.name).join(", ");
      throw new ConflictException(
        `Floor(s) with name(s) [${existingNames}] already exist in this property`,
      );
    }

    return;
  }
  async syncFloors(names: string[], propertyId: string) {
    // Normalize names (trim + unique)
    const uniqueNames = [...new Set(names.map((n) => n.trim()))];

    // Get existing floors from DB
    const existingFloors = await this.findAll({
      where: { propertyId },
      select: { id: true, name: true },
    });

    const existingNames = existingFloors.map((f) => f.name);

    // Check if both arrays are exactly the same
    const isSame =
      uniqueNames.length === existingNames.length &&
      uniqueNames.every((name) => existingNames.includes(name));

    if (isSame) return; // nothing to change

    // Floors to delete → in DB but not in input
    const toDelete = existingFloors
      .filter((f) => !uniqueNames.includes(f.name))
      .map((f) => f.id);

    // Floors to create → in input but not in DB
    const toCreate = uniqueNames
      .filter((name) => !existingNames.includes(name))
      .map((name) => ({
        name,
        propertyId,
      }));

    // Hard delete removed floors
    if (toDelete.length) {
      await this.propertyFloorRepo.delete(toDelete);
    }

    // Create new floors
    if (toCreate.length) {
      await this.propertyFloorRepo.save(toCreate);
    }
    return;
  }
}
