import { PartialType } from '@nestjs/mapped-types';
import { CreatePronunciationCategoryDto } from './create-pronunciation-category.dto';

export class UpdatePronunciationCategoryDto extends PartialType(CreatePronunciationCategoryDto) { }