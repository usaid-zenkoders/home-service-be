import { BaseRepositoryService } from "src/database/repository/base-service";
import { AdminEntity } from "../entities/admin.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

export class AdminRepository extends BaseRepositoryService<AdminEntity> {
  constructor(
    @InjectRepository(AdminEntity)
    private readonly adminRepo: Repository<AdminEntity>,
  ) {
    super(adminRepo, AdminEntity.name);
  }
}
