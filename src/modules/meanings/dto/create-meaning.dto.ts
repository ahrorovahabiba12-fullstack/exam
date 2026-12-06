import {
    IsString,
    IsInt,
    IsOptional,
    IsIn,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMeaningDto {
    @Type(() => Number)
    @IsInt()
    word_id!: number;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(128)
    short_value?: string | null;

    @IsString()
    @IsNotEmpty()
    value!: string;

    @IsOptional()
    @IsString()
    notes?: string | null;

    @IsOptional()
    @IsIn(['a1', 'a2', 'b1', 'b2', 'c1', 'c2'])
    cefr_level?: 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2' | null;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    position?: number;
}