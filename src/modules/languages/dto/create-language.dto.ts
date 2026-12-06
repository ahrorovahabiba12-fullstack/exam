import {
    IsString,
    IsBoolean,
    IsOptional,
    IsNotEmpty,
    MaxLength,
} from 'class-validator';

export class CreateLanguageDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(64)
    title!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(64)
    native_title!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(8)
    short_code!: string;

    @IsOptional()
    @IsBoolean()
    is_rtl?: boolean;
}