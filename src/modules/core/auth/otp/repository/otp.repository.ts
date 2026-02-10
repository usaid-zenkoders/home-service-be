import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { BaseRepositoryService } from "src/database/repository/base-service";
import { Repository } from "typeorm";
import { OtpEntity } from "../entities/otp.entity";

@Injectable()
export class OtpRepository extends BaseRepositoryService<OtpEntity> {
  constructor(
    @InjectRepository(OtpEntity)
    private readonly otpRepo: Repository<OtpEntity>,
  ) {
    super(otpRepo, OtpEntity.name);
  }
}
