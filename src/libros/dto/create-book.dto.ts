import { IsString, IsInt, IsBoolean, IsOptional, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ example: 'Clean Code' })
  @IsString()
  title!: string;

  @ApiProperty({ example: 'Robert Martin' })
  @IsString()
  author!: string;

  @ApiProperty({ example: 2008 })
  @IsInt()
  @Min(0)
  @Max(new Date().getFullYear())
  year!: number;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  read?: boolean;
}