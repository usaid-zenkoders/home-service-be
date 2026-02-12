import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { BaseRepositoryService } from "src/database/repository/base-service";
import { ILike, In, Not, Repository } from "typeorm";
import { PropertySpaceEntity } from "./entities/property-space.entity";

@Injectable()
export class PropertySpaceRepository extends BaseRepositoryService<PropertySpaceEntity> {
  constructor(
    @InjectRepository(PropertySpaceEntity)
    private readonly propertySpaceRepo: Repository<PropertySpaceEntity>,
  ) {
    super(propertySpaceRepo, PropertySpaceEntity.name);
  }

  async findbyNameOrThrow(name: string, spaceId: string) {
    const SpaceExist = await this.findOne({
      where: { name: ILike(name), id: Not(spaceId) },
      select: { id: true, name: true },
    });
    if (SpaceExist) {
      throw new ConflictException(
        `Space with name ${SpaceExist.name} already exist in this property`,
      );
    }
    return;
  }
  async findManybyNameOrThrow(names: string[], propertyId: string) {
    const spacesExist = await this.findAll({
      where: { name: In(names), propertyId },
      select: { id: true, name: true },
    });

    if (spacesExist.length > 0) {
      // Collect all existing names
      const existingNames = spacesExist.map((f) => f.name).join(", ");
      throw new ConflictException(
        `Space(s) with name(s) [${existingNames}] already exist in this property`,
      );
    }

    return;
  }
  async findByIdOrThrow(id: string) {
    const result = this.repository.findOne({ where: { id } as any });
    if (!result) throw new NotFoundException("Space doesnot exist");
    return result;
  }
}
