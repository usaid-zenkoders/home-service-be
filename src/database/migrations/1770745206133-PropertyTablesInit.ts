import { MigrationInterface, QueryRunner } from "typeorm";

export class PropertyTablesInit1770745206133 implements MigrationInterface {
    name = 'PropertyTablesInit1770745206133'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."property_type_enum" AS ENUM('House', 'Apartment', 'Building', 'Other')`);
        await queryRunner.query(`CREATE TYPE "public"."property_createdbyrole_enum" AS ENUM('home_owner', 'admin', 'service_provider')`);
        await queryRunner.query(`CREATE TABLE "property" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), "deleted_at" TIMESTAMP, "name" text NOT NULL, "type" "public"."property_type_enum" NOT NULL, "otherType" text, "matterport_link" text, "square_footage" integer NOT NULL, "bedroom" integer NOT NULL DEFAULT '0', "bathroom" integer NOT NULL DEFAULT '0', "address" text NOT NULL, "country" text NOT NULL, "city" text NOT NULL, "zipcode" text, "createdBy" text, "createdByRole" "public"."property_createdbyrole_enum" NOT NULL DEFAULT 'admin', CONSTRAINT "UQ_d09d87a1fcf600dc0741f9f48d7" UNIQUE ("name"), CONSTRAINT "PK_d80743e6191258a5003d5843b4f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_d80743e6191258a5003d5843b4" ON "property" ("id") `);
        await queryRunner.query(`CREATE INDEX "IDX_7117be810447500a320eb050b1" ON "property" ("createdByRole") `);
        await queryRunner.query(`CREATE TABLE "property_floor" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), "deleted_at" TIMESTAMP, "name" text NOT NULL, "property_id" uuid NOT NULL, CONSTRAINT "PK_f4b730e4441afe0276124921f4f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_f4b730e4441afe0276124921f4" ON "property_floor" ("id") `);
        await queryRunner.query(`CREATE TABLE "property_space" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), "deleted_at" TIMESTAMP, "name" text NOT NULL, "property_id" uuid NOT NULL, "floor_id" uuid NOT NULL, CONSTRAINT "PK_e293db2298f5d3c37b1de1dbb6a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_e293db2298f5d3c37b1de1dbb6" ON "property_space" ("id") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_e293db2298f5d3c37b1de1dbb6"`);
        await queryRunner.query(`DROP TABLE "property_space"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_f4b730e4441afe0276124921f4"`);
        await queryRunner.query(`DROP TABLE "property_floor"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_7117be810447500a320eb050b1"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_d80743e6191258a5003d5843b4"`);
        await queryRunner.query(`DROP TABLE "property"`);
        await queryRunner.query(`DROP TYPE "public"."property_createdbyrole_enum"`);
        await queryRunner.query(`DROP TYPE "public"."property_type_enum"`);
    }

}
