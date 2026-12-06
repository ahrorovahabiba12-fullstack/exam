import {
    IsString,
    IsInt,
    IsOptional,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePropertyDto {
    @Type(() => Number)
    @IsInt()
    category_id!: number;

    @IsString()
    @IsNotEmpty()
    @MaxLength(64)
    value!: string;

    @IsOptional()
    @IsString()
    description?: string | null;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    position?: number;
}