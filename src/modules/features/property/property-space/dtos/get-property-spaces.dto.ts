import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID } from "class-validator";

export class GetPropertySpacesDto {
  @ApiProperty({
    name: "search",
    description: "Filter result by adding search value",
    required: false,
  })
  @IsString()
  @IsOptional()
  search: string;
  @ApiProperty({ name: "floorId", example: "floor-uuid" })
  @IsUUID("all", { message: "Floor Id must be a valid UUID" })
  @IsOptional()
  floorId: string;
}
