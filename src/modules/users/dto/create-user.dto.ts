import {
    IsString,
    IsOptional,
    IsIn,
    IsDateString,
    IsNotEmpty,
    MaxLength,
    MinLength,
} from 'class-validator';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(64)
    username!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(32)
    first_name!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(32)
    last_name!: string;

    @IsOptional()
    @IsString()
    @MaxLength(256)
    profile_image?: string | null;

    @IsIn(['male', 'female'])
    gender!: 'male' | 'female';

    @IsDateString()
    birth_date!: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(128)
    password!: string;

    @IsOptional()
    @IsString()
    @MaxLength(32)
    phone_number?: string | null;
}