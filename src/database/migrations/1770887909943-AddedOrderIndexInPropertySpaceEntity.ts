import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedOrderIndexInPropertySpaceEntity1770887909943 implements MigrationInterface {
    name = 'AddedOrderIndexInPropertySpaceEntity1770887909943'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "property_space" ADD "order_index" integer NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "property_space" DROP COLUMN "order_index"`);
    }

}
