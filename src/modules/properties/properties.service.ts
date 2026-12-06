import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { successRes } from '../../common/helper/success-response';

@Injectable()
export class PropertiesService {
  constructor(private readonly prisma: PrismaService) { }

  async create(dto: CreatePropertyDto) {
    const category = await this.prisma.property_categories.findUnique({
      where: { id: dto.category_id },
    });

    if (!category) {
      throw new NotFoundException('Xususiyat kategoriyasi topilmadi');
    }

    const property = await this.prisma.properties.create({
      data: {
        categoryId: dto.category_id,
        value: dto.value,
        description: dto.description,
        position: dto.position,
      },
      include: {
        category: true,
      },
    });

    return successRes(property, 201);
  }

  async findAll() {
    const properties = await this.prisma.properties.findMany({
      include: {
        category: {
          include: {
            language: true,
          },
        },
      },
      orderBy: { id: 'asc' },
    });

    return successRes(properties);
  }

  async findOne(id: number) {
    const property = await this.prisma.properties.findUnique({
      where: { id },
      include: {
        category: {
          include: {
            language: true,
          },
        },
      },
    });

    if (!property) {
      throw new NotFoundException('Xususiyat topilmadi');
    }

    return successRes(property);
  }

  async update(id: number, dto: UpdatePropertyDto) {
    const existing = await this.prisma.properties.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Xususiyat topilmadi');
    }

    if (dto.category_id !== undefined) {
      const category = await this.prisma.property_categories.findUnique({
        where: { id: dto.category_id },
      });

      if (!category) {
        throw new NotFoundException('Xususiyat kategoriyasi topilmadi');
      }
    }

    const property = await this.prisma.properties.update({
      where: { id },
      data: {
        ...(dto.category_id !== undefined && {
          categoryId: dto.category_id,
        }),
        ...(dto.value !== undefined && { value: dto.value }),
        ...(dto.description !== undefined && {
          description: dto.description,
        }),
        ...(dto.position !== undefined && { position: dto.position }),
      },
      include: {
        category: true,
      },
    });

    return successRes(property);
  }

  async remove(id: number) {
    const existing = await this.prisma.properties.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Xususiyat topilmadi');
    }

    await this.prisma.properties.delete({
      where: { id },
    });

    return successRes({
      message: "Xususiyat muvaffaqiyatli o‘chirildi",
    });
  }
}
