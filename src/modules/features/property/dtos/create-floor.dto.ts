import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty } from "class-validator";

export class CreateFloorDto {
  @ApiProperty({ name: "name", example: "Floor 1" })
  @IsString({ message: "Floor name must be a string" })
  @IsNotEmpty({ message: "Floor name cannot be empty" })
  name: string;
}
