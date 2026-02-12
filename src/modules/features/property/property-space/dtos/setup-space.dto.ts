import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import {
  IsArray,
  ArrayNotEmpty,
  ValidateNested,
  IsNotEmpty,
} from "class-validator";
import { CreateSpaceDto } from "./create-space.dto";

export class SetupSpaceDto {
  @ApiProperty({
    name: "spaces",
    type: [CreateSpaceDto],
    example: [{ name: "Bedroom", floorId: "floor-uuid" }],
  })
  @IsArray({ message: "Spaces must be an array" })
  @ArrayNotEmpty({ message: "Spaces array cannot be empty" })
  @ValidateNested({ each: true })
  @Type(() => CreateSpaceDto)
  @IsNotEmpty({ message: "Spaces field is required" })
  spaces: CreateSpaceDto[];
}
