import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';
import { CreatePropertyCategoryDto } from './dto/create-property-category.dto';
import { UpdatePropertyCategoryDto } from './dto/update-property-category.dto';
import { successRes } from '../../common/helper/success-response';

@Injectable()
export class PropertyCategoriesService {
  constructor(private readonly prisma: PrismaService) { }

  async create(dto: CreatePropertyCategoryDto) {
    const language = await this.prisma.languages.findUnique({
      where: { id: dto.language_id },
    });

    if (!language) {
      throw new NotFoundException('Til topilmadi');
    }

    try {
      const category = await this.prisma.property_categories.create({
        data: dto,
      });

      return successRes(category, 201);
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Bu tilda bunday xususiyat kategoriyasi mavjud',
        );
      }

      throw error;
    }
  }

  async findAll() {
    const categories = await this.prisma.property_categories.findMany({
      include: {
        language: true,
        properties: true,
      },
      orderBy: { id: 'asc' },
    });

    return successRes(categories);
  }

  async findOne(id: number) {
    const category = await this.prisma.property_categories.findUnique({
      where: { id },
      include: {
        language: true,
        properties: true,
      },
    });

    if (!category) {
      throw new NotFoundException('Xususiyat kategoriyasi topilmadi');
    }

    return successRes(category);
  }

  async update(id: number, dto: UpdatePropertyCategoryDto) {
    const existing = await this.prisma.property_categories.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Xususiyat kategoriyasi topilmadi');
    }

    if (dto.language_id !== undefined) {
      const language = await this.prisma.languages.findUnique({
        where: { id: dto.language_id },
      });

      if (!language) {
        throw new NotFoundException('Til topilmadi');
      }
    }

    try {
      const category = await this.prisma.property_categories.update({
        where: { id },
        data: dto,
      });

      return successRes(category);
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Bu tilda bunday xususiyat kategoriyasi mavjud',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    const existing = await this.prisma.property_categories.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Xususiyat kategoriyasi topilmadi');
    }

    await this.prisma.property_categories.delete({
      where: { id },
    });

    return successRes({
      message: "Xususiyat kategoriyasi muvaffaqiyatli o‘chirildi",
    });
  }
}
