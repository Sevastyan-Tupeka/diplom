import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEvents1770104299801 implements MigrationInterface {
  name = 'CreateEvents1770104299801';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "events" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying(255) NOT NULL, "description" character varying(600) NOT NULL, "ownerId" uuid NOT NULL, "createAt" TIMESTAMP NOT NULL DEFAULT now(), "updateAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "PK_40731c7151fe4be3116e45ddf73" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_72bbe49600962f125177d7d12" ON "events" ("ownerId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_72bbe49600962f125177d7d6b6" ON "events" ("ownerId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_72bbe49600962f125177d7d6b6"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_72bbe49600962f125177d7d6b6"`,
    );
    await queryRunner.query(`DROP TABLE "events"`);
  }
}
