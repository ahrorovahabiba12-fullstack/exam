import {
    IsString,
    IsInt,
    IsNotEmpty,
    IsOptional,
    MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePronunciationCategoryDto {
    @Type(() => Number)
    @IsInt()
    language_id!: number;

    @IsString()
    @IsNotEmpty()
    @MaxLength(128)
    title!: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    position?: number;
}