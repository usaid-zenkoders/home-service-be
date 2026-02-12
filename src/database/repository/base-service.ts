import { Logger } from "@nestjs/common";
import {
  Repository,
  FindManyOptions,
  FindOneOptions,
  DeepPartial,
  ObjectLiteral,
  FindOptionsWhere,
  QueryRunner,
} from "typeorm";
import { QueryDeepPartialEntity } from "typeorm/query-builder/QueryPartialEntity";

type ID = string;

export abstract class BaseRepositoryService<
  T extends ObjectLiteral & { id: ID },
> {
  protected readonly logger: Logger;

  constructor(
    protected readonly repository: Repository<T>,
    entityName: string,
  ) {
    this.logger = new Logger(entityName);
  }

  // Create Query Builder
  createQueryBuilder(alias?: string) {
    return this.repository.createQueryBuilder(alias);
  }
  // Create Query Runner
  queryRunner() {
    return this.repository.queryRunner as QueryRunner;
  }
  /* ---------------------------------- READ ---------------------------------- */

  async findAll(options?: FindManyOptions<T>): Promise<T[]> {
    const start = Date.now();
    const result = await this.repository.find(options);
    this.logQueryTime("findAll", start);
    return result;
  }

  async findOne(options: FindOneOptions<T>): Promise<T | null> {
    const start = Date.now();
    const result = await this.repository.findOne(options);
    this.logQueryTime("findOne", start);
    return result;
  }

  async findById(id: ID): Promise<T | null> {
    return this.repository.findOne({ where: { id } as any });
  }

  async findOneOrFail(options: FindOneOptions<T>): Promise<T> {
    const start = Date.now();
    const result = await this.repository.findOneOrFail(options);
    this.logQueryTime("findOneOrFail", start);
    return result;
  }

  async findAndCount(options?: FindManyOptions<T>): Promise<[T[], number]> {
    const start = Date.now();
    const result = await this.repository.findAndCount(options);
    this.logQueryTime("findAndCount", start);
    return result;
  }

  /* ---------------------------------- WRITE --------------------------------- */

  async create(data: DeepPartial<T>): Promise<T> {
    return this.repository.save(this.repository.create(data));
  }

  async upsert(data: DeepPartial<T>, conflictPaths: (keyof T)[]): Promise<T> {
    const start = Date.now();

    const result = await this.repository
      .createQueryBuilder()
      .insert()
      .into(this.repository.metadata.target)
      .values(data)
      .orUpdate(Object.keys(data) as string[], conflictPaths as string[])
      .returning("*")

      .execute();

    this.logQueryTime("upsert", start);

    return result.raw[0] as T;
  }

  async bulkCreate(data: DeepPartial<T>[]): Promise<T[]> {
    return this.repository.save(data);
  }

  async update(id: ID, data: QueryDeepPartialEntity<T>): Promise<T | null> {
    await this.repository.update(id, data);
    return this.findById(id);
  }

  async softDelete(id: ID) {
    return this.repository.softDelete(id);
  }

  async hardDelete(id: ID) {
    return this.repository.delete(id);
  }
  async hardDeleteMany(params: FindOptionsWhere<T>) {
    return this.repository.delete(params);
  }

  /* ------------------------------ PERFORMANCE ------------------------------- */

  protected logQueryTime(method: string, start: number) {
    const duration = Date.now() - start;

    if (duration > 200) {
      this.logger.warn(`⚠️ [SLOW] ${method} | ⏱ ${duration}ms`);
    } else if (duration > 100) {
      this.logger.log(`⚡ [OK] ${method} | ⏱ ${duration}ms`);
    } else {
      this.logger.debug(`✅ [FAST] ${method} | ⏱ ${duration}ms`);
    }
  }
}
