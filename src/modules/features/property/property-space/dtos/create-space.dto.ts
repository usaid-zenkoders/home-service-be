import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";

export class BaseSpaceDto {
  @ApiProperty({ name: "name", example: "Kitchen" })
  @IsString({ message: "Space name must be a string" })
  @IsNotEmpty({ message: "Space name cannot be empty" })
  name: string;
}

export class CreateSpaceDto extends BaseSpaceDto {
  @ApiProperty({ name: "floorId", example: "floor-uuid" })
  @IsUUID("all", { message: "Floor Id must be a valid UUID" })
  @IsNotEmpty({ message: "Floor Id cannot be empty" })
  floorId: string;

  @ApiProperty({ name: "parentSpaceId", example: "parent-space-uuid" })
  @IsOptional()
  @IsUUID("all", { message: "Parent Space Id must be a valid UUID" })
  parentSpaceId: string;
}
