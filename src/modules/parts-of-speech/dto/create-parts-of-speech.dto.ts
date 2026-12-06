import {
    IsString,
    IsInt,
    IsOptional,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePartsOfSpeechDto {
    @Type(() => Number)
    @IsInt()
    language_id!: number;

    @IsString()
    @IsNotEmpty()
    @MaxLength(64)
    title!: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(16)
    short_title?: string | null;

    @IsOptional()
    @IsString()
    description?: string | null;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    position?: number;
}