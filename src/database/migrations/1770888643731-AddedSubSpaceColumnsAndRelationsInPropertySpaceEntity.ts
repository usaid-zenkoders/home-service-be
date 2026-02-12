import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedSubSpaceColumnsAndRelationsInPropertySpaceEntity1770888643731 implements MigrationInterface {
    name = 'AddedSubSpaceColumnsAndRelationsInPropertySpaceEntity1770888643731'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "property_space" ADD "parent_space_id" uuid`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD "parentSpaceId" uuid`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_79d0dcc43b3056618924f042632" FOREIGN KEY ("parentSpaceId") REFERENCES "property_space"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_79d0dcc43b3056618924f042632"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP COLUMN "parentSpaceId"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP COLUMN "parent_space_id"`);
    }

}
