import {
    IsString,
    IsInt,
    IsOptional,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDictionaryDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(128)
    title!: string;

    @IsOptional()
    @IsString()
    description?: string | null;

    @Type(() => Number)
    @IsInt()
    source_language_id!: number;

    @Type(() => Number)
    @IsInt()
    target_language_id!: number;
}