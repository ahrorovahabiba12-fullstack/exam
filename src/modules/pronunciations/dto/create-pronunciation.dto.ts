import {
    IsString,
    IsInt,
    IsOptional,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePronunciationDto {
    @Type(() => Number)
    @IsInt()
    word_id!: number;      

    @Type(() => Number)
    @IsInt()
    category_id!: number;

    @IsString()
    @IsNotEmpty()
    @MaxLength(128)
    value!: string;

    @IsOptional()
    @IsString()
    @MaxLength(256)
    audio?: string | null;
}