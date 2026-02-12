import { MigrationInterface, QueryRunner } from "typeorm";

export class FixSomeColumnsJoin1770898581634 implements MigrationInterface {
    name = 'FixSomeColumnsJoin1770898581634'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_f38ade3de03b7f2f9b830c65b60"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_6e02210c0343be48cd0e5bdda37"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_79d0dcc43b3056618924f042632"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP COLUMN "propertyId"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP COLUMN "floorId"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP COLUMN "parentSpaceId"`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_576e9042a2f86cc62db353fead0" FOREIGN KEY ("parent_space_id") REFERENCES "property_space"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_67b50ce450456e4066694444ea7" FOREIGN KEY ("property_id") REFERENCES "property"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_c958e57e2ff4c09b16b1b915a40" FOREIGN KEY ("floor_id") REFERENCES "property_floor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_c958e57e2ff4c09b16b1b915a40"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_67b50ce450456e4066694444ea7"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_576e9042a2f86cc62db353fead0"`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD "parentSpaceId" uuid`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD "floorId" uuid`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD "propertyId" uuid`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_79d0dcc43b3056618924f042632" FOREIGN KEY ("parentSpaceId") REFERENCES "property_space"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_6e02210c0343be48cd0e5bdda37" FOREIGN KEY ("floorId") REFERENCES "property_floor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_f38ade3de03b7f2f9b830c65b60" FOREIGN KEY ("propertyId") REFERENCES "property"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
