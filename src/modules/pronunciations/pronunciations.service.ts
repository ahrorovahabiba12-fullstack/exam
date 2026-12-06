import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { mkdir, writeFile } from 'fs/promises';
import { basename, extname, join } from 'path';

@Injectable()
export class PronunciationsService {
  constructor(private readonly prisma: PrismaService) { }

  async create(
    dto: CreatePronunciationDto,
    audioFile?: {
      originalname: string;
      buffer: Buffer;
    },
  ) {
    let audioPath = dto.audio ?? null;

    if (audioFile) {
      const uploadDir = join(process.cwd(), 'uploads', 'audio');

      await mkdir(uploadDir, { recursive: true });

      const fileName = basename(
        audioFile.originalname.replace(/\\/g, '/'),
      );

      const extension = extname(fileName).toLowerCase();

      if (!fileName || !extension) {
        throw new BadRequestException(
          'Audio fayl nomi noto‘g‘ri',
        );
      }

      const filePath = join(uploadDir, fileName);

      try {
        await writeFile(filePath, audioFile.buffer, {
          flag: 'wx',
        });
      } catch (error) {
        if (
          (error as NodeJS.ErrnoException).code === 'EEXIST'
        ) {
          throw new BadRequestException(
            'Bu nomdagi audio fayl allaqachon mavjud',
          );
        }

        throw error;
      }

      audioPath = `uploads/audio/${fileName}`;
    }

    return this.prisma.pronunciations.create({
      data: {
        word_id: dto.word_id,
        category_id: dto.category_id,
        value: dto.value,
        audio: audioPath,
      },
      include: {
        word: true,
        category: true,
      },
    });
  }

  async findAll() {
    return this.prisma.pronunciations.findMany({
      include: {
        word: true,
        category: true,
      },
    });
  }

  async findOne(id: number) {
    const pronunciation = await this.prisma.pronunciations.findUnique({
      where: { id },
      include: {
        word: true,
        category: true,
      },
    });

    if (!pronunciation) {
      throw new NotFoundException('Pronunciation not found');
    }

    return pronunciation;
  }

  async update(
    id: number,
    dto: UpdatePronunciationDto,
  ) {
    await this.findOne(id);

    return this.prisma.pronunciations.update({
      where: { id },
      data: dto,
      include: {
        word: true,
        category: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.pronunciations.delete({
      where: { id },
    });
  }
}