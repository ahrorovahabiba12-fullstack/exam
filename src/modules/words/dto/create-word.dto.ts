import {
    IsString,
    IsInt,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateWordDto {
    @Type(() => Number)
    @IsInt()
    dictionary_id!: number;

    @Type(() => Number)
    @IsInt()
    part_of_speech_id!: number;

    @IsString()
    @IsNotEmpty()
    @MaxLength(128)
    value!: string;
}