
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';
import { CreatePartsOfSpeechDto } from './dto/create-parts-of-speech.dto';
import { UpdatePartsOfSpeechDto } from './dto/update-parts-of-speech.dto';
import { successRes } from '../../common/helper/success-response';

@Injectable()
export class PartsOfSpeechService {
  constructor(private readonly prisma: PrismaService) { }

  async create(dto: CreatePartsOfSpeechDto) {
    const language = await this.prisma.languages.findUnique({
      where: { id: dto.language_id },
    });

    if (!language) {
      throw new NotFoundException('Til topilmadi');
    }

    const partOfSpeech = await this.prisma.parts_of_speech.create({
      data: dto,
    });

    return successRes(partOfSpeech, 201);
  }

  async findAll() {
    const partsOfSpeech = await this.prisma.parts_of_speech.findMany({
      include: {
        language: true,
      },
      orderBy: { id: 'asc' },
    });

    return successRes(partsOfSpeech);
  }

  async findOne(id: number) {
    const partOfSpeech = await this.prisma.parts_of_speech.findUnique({
      where: { id },
      include: {
        language: true,
      },
    });

    if (!partOfSpeech) {
      throw new NotFoundException('So‘z turkumi topilmadi');
    }

    return successRes(partOfSpeech);
  }

  async update(id: number, dto: UpdatePartsOfSpeechDto) {
    const existing = await this.prisma.parts_of_speech.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('So‘z turkumi topilmadi');
    }

    if (dto.language_id !== undefined) {
      const language = await this.prisma.languages.findUnique({
        where: { id: dto.language_id },
      });

      if (!language) {
        throw new NotFoundException('Til topilmadi');
      }
    }

    const partOfSpeech = await this.prisma.parts_of_speech.update({
      where: { id },
      data: dto,
    });

    return successRes(partOfSpeech);
  }

  async remove(id: number) {
    const existing = await this.prisma.parts_of_speech.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('So‘z turkumi topilmadi');
    }

    await this.prisma.parts_of_speech.delete({
      where: { id },
    });

    return successRes({
      message: "So‘z turkumi muvaffaqiyatli o‘chirildi",
    });
  }
}
