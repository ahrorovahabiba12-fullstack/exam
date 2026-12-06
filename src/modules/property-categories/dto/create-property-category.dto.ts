import {
    IsString,
    IsInt,
    IsBoolean,
    IsOptional,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePropertyCategoryDto {
    @Type(() => Number)
    @IsInt()
    language_id!: number;

    @IsString()
    @IsNotEmpty()
    @MaxLength(64)
    title!: string;

    @IsOptional()
    @IsString()
    description?: string | null;

    @IsOptional()
    @IsBoolean()
    is_mutually_exclusive?: boolean;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    position?: number;
}