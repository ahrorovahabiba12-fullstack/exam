import { PartialType } from '@nestjs/mapped-types';
import { CreatePartsOfSpeechDto } from './create-parts-of-speech.dto';

export class UpdatePartsOfSpeechDto extends PartialType(CreatePartsOfSpeechDto) {}
