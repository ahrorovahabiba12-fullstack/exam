import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWordDto } from './dto/create-word.dto';
import { UpdateWordDto } from './dto/update-word.dto';
import { PrismaService } from '../../config/database/prisma.service';
import { successRes } from '../../common/helper/success-response';

@Injectable()
export class WordsService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createWordDto: CreateWordDto) {
    const word = await this.prisma.words.create({
      data: {
        dictionary_id: createWordDto.dictionary_id,
        part_of_speech_id: createWordDto.part_of_speech_id,
        value: createWordDto.value,
        normalized_value: createWordDto.value.trim().toLowerCase(),
      },
    });

    return successRes(word, 201);
  }

  async findAll() {
    const words = await this.prisma.words.findMany();

    return successRes(words);
  }

  async findOne(id: number) {
    const word = await this.prisma.words.findUnique({
      where: { id },
    });

    if (!word) {
      throw new NotFoundException("So'z topilmadi");
    }

    return successRes(word);
  }

  async update(id: number, updateWordDto: UpdateWordDto) {
    await this.findOne(id);

    const word = await this.prisma.words.update({
      where: { id },
      data: {
        ...updateWordDto,
        ...(updateWordDto.value !== undefined && {
          normalized_value: updateWordDto.value.trim().toLowerCase(),
        }),
      },
    });

    return successRes(word);
  }

  async remove(id: number) {
    await this.findOne(id);

    const word = await this.prisma.words.delete({ where: { id } });

    return successRes(word);
  }
}