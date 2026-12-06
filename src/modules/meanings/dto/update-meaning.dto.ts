import { PartialType } from '@nestjs/mapped-types';
import { CreateMeaningDto } from './create-meaning.dto';

export class UpdateMeaningDto extends PartialType(CreateMeaningDto) {}
