import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { PrismaService } from '../../config/database/prisma.service';
import { successRes } from '../../common/helper/success-response';

@Injectable()
export class MeaningsService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createMeaningDto: CreateMeaningDto) {
    const meaning = await this.prisma.meanings.create({
      data: {
        word_id: createMeaningDto.word_id,
        short_value: createMeaningDto.short_value,
        value: createMeaningDto.value,
        normalized_value: createMeaningDto.value.trim().toLowerCase(),
        notes: createMeaningDto.notes,
        cefr_level: createMeaningDto.cefr_level,
        position: createMeaningDto.position,
      },
    });

    return successRes(meaning, 201);
  }

  async findAll() {
    const meanings = await this.prisma.meanings.findMany();

    return successRes(meanings);
  }

  async findOne(id: number) {
    const meaning = await this.prisma.meanings.findUnique({ where: { id } });

    if (!meaning) {
      throw new NotFoundException('Ma’no topilmadi');
    }

    return successRes(meaning);
  }

  async update(id: number, updateMeaningDto: UpdateMeaningDto) {
    await this.findOne(id);

    const meaning = await this.prisma.meanings.update({
      where: { id },
      data: {
        ...updateMeaningDto,
        ...(updateMeaningDto.value !== undefined && {
          normalized_value: updateMeaningDto.value.trim().toLowerCase()
        }),
      },
    });

    return successRes(meaning);
  }

  async remove(id: number) {
    await this.findOne(id);

    const meaning = await this.prisma.meanings.delete({ where: { id } });

    return successRes(meaning);
  }
}