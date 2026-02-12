import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { BaseRepositoryService } from "src/database/repository/base-service";
import {
  FindOptionsRelations,
  FindOptionsSelect,
  ILike,
  Not,
  Repository,
} from "typeorm";
import { PropertyEntity } from "../entities/property.entity";

@Injectable()
export class PropertyRepository extends BaseRepositoryService<PropertyEntity> {
  constructor(
    @InjectRepository(PropertyEntity)
    private readonly propertyRepo: Repository<PropertyEntity>,
  ) {
    super(propertyRepo, PropertyEntity.name);
  }

  async findByNameAndOwnerOrThrow(
    name: string,
    createdBy: string,
    propertyId?: string,
  ) {
    const propertyExist = await this.findOne({
      where: {
        ...(propertyId && { id: Not(propertyId) }),
        name: ILike(name),
        createdBy,
      },
      select: { id: true, name: true },
    });
    if (propertyExist) {
      throw new ConflictException(
        `Property with name ${propertyExist.name} already exist`,
      );
    }
    return;
  }

  async findOneByIdAndOwnerOrFail(
    id: string,
    createdBy: string,
    select?: FindOptionsSelect<PropertyEntity>,
    relations?: FindOptionsRelations<PropertyEntity>,
  ) {
    const property = await this.findOne({
      where: { id, createdBy },
      select,
      relations,
    });
    if (!property) {
      throw new NotFoundException("Property not found");
    }
    return property;
  }
}
