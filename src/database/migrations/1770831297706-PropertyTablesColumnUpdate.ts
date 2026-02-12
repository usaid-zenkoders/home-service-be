import { MigrationInterface, QueryRunner } from "typeorm";

export class PropertyTablesColumnUpdate1770831297706 implements MigrationInterface {
    name = 'PropertyTablesColumnUpdate1770831297706'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "property_space" ADD "propertyId" uuid`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD "floorId" uuid`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_f38ade3de03b7f2f9b830c65b60" FOREIGN KEY ("propertyId") REFERENCES "property"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "property_space" ADD CONSTRAINT "FK_6e02210c0343be48cd0e5bdda37" FOREIGN KEY ("floorId") REFERENCES "property_floor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "property_floor" ADD CONSTRAINT "FK_00a2dcdb5995a86f0626ea91303" FOREIGN KEY ("property_id") REFERENCES "property"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "property_floor" DROP CONSTRAINT "FK_00a2dcdb5995a86f0626ea91303"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_6e02210c0343be48cd0e5bdda37"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP CONSTRAINT "FK_f38ade3de03b7f2f9b830c65b60"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP COLUMN "floorId"`);
        await queryRunner.query(`ALTER TABLE "property_space" DROP COLUMN "propertyId"`);
    }

}
