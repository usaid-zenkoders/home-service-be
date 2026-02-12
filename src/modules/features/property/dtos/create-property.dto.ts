import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsArray,
  ArrayNotEmpty,
  IsNumber,
  MaxLength,
  MinLength,
  ValidateIf,
} from "class-validator";
import { Type } from "class-transformer";
import { PROPERTY_TYPE_ENUM } from "src/types/property/enums";
import { ApiProperty } from "@nestjs/swagger";

export class CreatePropertyDto {
  @ApiProperty({
    name: "name",
    example: "Sunset Villa",
    description: "Name of the property",
  })
  @IsString({ message: "Property Name must be a string" })
  @IsNotEmpty({ message: "Property Name is required" })
  @MaxLength(100, { message: "Property Name should not exceed 100 characters" })
  @MinLength(4, {
    message: "Property name should be at least 4 characters long",
  })
  name: string;

  @ApiProperty({
    name: "type",
    enum: PROPERTY_TYPE_ENUM,
    example: PROPERTY_TYPE_ENUM.HOUSE,
    description: "Type of the property",
  })
  @IsEnum(PROPERTY_TYPE_ENUM)
  type: PROPERTY_TYPE_ENUM;

  @ApiProperty({
    name: "otherType",
    example: "Cottage",
    description: "Specify the property type when 'type' is set to OTHER",
  })
  @ValidateIf(
    (payload: { type: PROPERTY_TYPE_ENUM }) =>
      payload.type === PROPERTY_TYPE_ENUM.OTHER,
  )
  @IsNotEmpty({ message: "Other property type is required when type is OTHER" })
  @MaxLength(100, {
    message: "Other property type should not exceed 100 characters",
  })
  @MinLength(4, {
    message: "Other property type should be at least 4 characters long",
  })
  otherType: string;

  @ApiProperty({
    name: "matterportLink",
    example: "https://my.matterport.com/show/?m=abcd1234",
    description: "Matterport 3D tour link of the property",
  })
  @IsOptional({ message: "Matterport link is required" })
  matterportLink: string;

  @ApiProperty({
    name: "squareFootage",
    example: 2500,
    description: "Total square footage of the property",
  })
  @Type(() => Number)
  @IsNumber({}, { message: "Square footage must be a number" })
  squareFootage: number;

  @ApiProperty({
    name: "floors",
    example: ["Ground Floor", "First Floor"],
    description: "List of floors in the property",
    type: [String],
  })
  @IsArray({ message: "Floors must be an array" })
  @ArrayNotEmpty({ message: "At least one floor is required" })
  floors: string[];

  @ApiProperty({
    name: "bedroom",
    example: 4,
    description: "Total bedrooms of the property",
  })
  @Type(() => Number)
  @IsNumber({}, { message: "Bedrooms count must be a number" })
  bedroom: number;

  @ApiProperty({
    name: "bathroom",
    example: 3,
    description: "Total bathrooms of the property",
  })
  @Type(() => Number)
  @IsNumber({}, { message: "Bathrooms count must be a number" })
  bathroom: number;

  @ApiProperty({
    name: "address",
    example: "123 Main Street, Block A",
    description: "Full address of the property",
  })
  @IsString({ message: "Address must be a string" })
  @IsNotEmpty({ message: "Address is required" })
  address: string;

  @ApiProperty({
    name: "city",
    example: "Karachi",
    description: "City where the property is located",
  })
  @IsString({ message: "City must be a string" })
  @IsNotEmpty({ message: "City is required" })
  city: string;

  @ApiProperty({
    name: "country",
    example: "Pakistan",
    description: "Country where the property is located",
  })
  @IsString({ message: "Country must be a string" })
  @IsNotEmpty({ message: "Country is required" })
  country: string;

  @ApiProperty({
    name: "zipcode",
    example: "75500",
    description: "Zip/Postal code (optional)",
    required: false,
  })
  @IsString({ message: "Zip code must be a string" })
  @IsOptional()
  zipcode?: string;
}
