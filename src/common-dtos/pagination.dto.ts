import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsOptional, IsString } from "class-validator";

export class PaginationDto {
  @ApiProperty({
    name: "skip",
    description: "Number of items to skip",
    example: 0,
    required: false,
  })
  @Type(() => Number)
  @IsOptional()
  skip: number;
  @ApiProperty({
    name: "take",
    description: "Number of items to take",
    example: 10,
    required: false,
  })
  @Type(() => Number)
  @IsOptional()
  take: number;
}

export class PaginationWithSearchDto extends PaginationDto {
  @ApiProperty({
    name: "search",
    description: "Filter result by adding search value",
    required: false,
  })
  @IsString()
  @IsOptional()
  search: string;
}
