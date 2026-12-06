import {
    IsString,
    IsInt,
    IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateExampleDto {
    @Type(() => Number)
    @IsInt()
    meaning_id!: number;

    @IsString()
    @IsNotEmpty()
    value!: string;

    @IsString()
    @IsNotEmpty()
    usage!: string;
}