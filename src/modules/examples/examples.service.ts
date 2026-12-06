import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CreateExampleDto } from './dto/create-example.dto';
import { UpdateExampleDto } from './dto/update-example.dto';

import { PrismaService } from '../../config/database/prisma.service';
import { successRes } from '../../common/helper/success-response';

@Injectable()
export class ExamplesService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createExampleDto: CreateExampleDto) {
    const example = await this.prisma.examples.create({
      data: {
        meaning_id: createExampleDto.meaning_id,
        value: createExampleDto.value,
        usage: createExampleDto.usage,
      },
    });

    return successRes(example, 201);
  }

  async findAll() {
    const examples = await this.prisma.examples.findMany();

    return successRes(examples);
  }

  async findOne(id: number) {
    const example = await this.prisma.examples.findUnique({ where: { id } });

    if (!example) {
      throw new NotFoundException('Misol topilmadi');
    }

    return successRes(example);
  }

  async update(id: number, updateExampleDto: UpdateExampleDto) {
    await this.findOne(id);

    const example = await this.prisma.examples.update({
      where: { id },
      data: updateExampleDto,
    });

    return successRes(example);
  }

  async remove(id: number) {
    await this.findOne(id);

    const example = await this.prisma.examples.delete({ where: { id } });

    return successRes(example);
  }
}