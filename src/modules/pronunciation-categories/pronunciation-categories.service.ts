import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciation-category.dto';
import { UpdatePronunciationCategoryDto } from './dto/update-pronunciation-category.dto';

@Injectable()
export class PronunciationCategoriesService {
  constructor(private readonly prisma: PrismaService) { }

  async create(dto: CreatePronunciationCategoryDto) {
    try {
      return await this.prisma.pronunciation_categories.create({
        data: dto,
        include: {
          language: true,
        },
      });
    } catch (error) {
      throw new ConflictException(
        'Bu tilda bunday nomli kategoriya mavjud',
      );
    }
  }

  async findAll() {
    return this.prisma.pronunciation_categories.findMany({
      include: {
        language: true,
      },
      orderBy: {
        position: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const category =
      await this.prisma.pronunciation_categories.findUnique({
        where: { id },
        include: {
          language: true,
        },
      });

    if (!category) {
      throw new NotFoundException(
        `Pronunciation category with ID ${id} not found`,
      );
    }

    return category;
  }

  async update(
    id: number,
    dto: UpdatePronunciationCategoryDto,
  ) {
    await this.findOne(id);

    try {
      return await this.prisma.pronunciation_categories.update({
        where: { id },
        data: dto,
        include: {
          language: true,
        },
      });
    } catch (error) {
      throw new ConflictException(
        'Bu tilda bunday nomli kategoriya mavjud',
      );
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    try {
      return await this.prisma.pronunciation_categories.delete({
        where: { id },
      });
    } catch (error) {
      throw new ConflictException(
        'Bu kategoriya pronunciation yozuvlariga bog‘langan. Avval ularni boshqa kategoriyaga o‘tkazing yoki o‘chiring.',
      );
    }
  }
}