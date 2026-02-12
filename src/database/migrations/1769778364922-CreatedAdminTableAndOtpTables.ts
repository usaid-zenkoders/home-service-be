import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatedAdminTableAndOtpTables1769778364922 implements MigrationInterface {
  name = "CreatedAdminTableAndOtpTables1769778364922";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "admin" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), "deleted_at" TIMESTAMP, "email" character varying NOT NULL, "password" character varying NOT NULL, CONSTRAINT "UQ_de87485f6489f5d0995f5841952" UNIQUE ("email"), CONSTRAINT "PK_e032310bcef831fb83101899b10" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_e032310bcef831fb83101899b1" ON "admin" ("id") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_de87485f6489f5d0995f584195" ON "admin" ("email") `,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."otps_generated_for_enum" AS ENUM('home_owner', 'admin', 'service_provider')`,
    );
    await queryRunner.query(
      `CREATE TABLE "otps" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "generated_for" "public"."otps_generated_for_enum" NOT NULL, "code" integer NOT NULL, "reason" character varying NOT NULL, "is_used" boolean NOT NULL DEFAULT false, "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP DEFAULT now(), CONSTRAINT "PK_91fef5ed60605b854a2115d2410" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_9bd09e59708ea02bb49081961c" ON "otps" ("email") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_20fff7ffdbd3ea2970353ce8b9" ON "otps" ("generated_for") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_10f6f829938d6e18bd9d013e94" ON "otps" ("code") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_8c4b47688c2810d2539e580d67" ON "otps" ("is_used") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_bd65700a251465579f9a84d76c" ON "otps" ("expires_at") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_bd65700a251465579f9a84d76c"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_8c4b47688c2810d2539e580d67"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_10f6f829938d6e18bd9d013e94"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_20fff7ffdbd3ea2970353ce8b9"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_9bd09e59708ea02bb49081961c"`,
    );
    await queryRunner.query(`DROP TABLE "otps"`);
    await queryRunner.query(`DROP TYPE "public"."otps_generated_for_enum"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_de87485f6489f5d0995f584195"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_e032310bcef831fb83101899b1"`,
    );
    await queryRunner.query(`DROP TABLE "admin"`);
  }
}
