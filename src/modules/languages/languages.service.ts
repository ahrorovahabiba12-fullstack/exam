import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';
import { CreateLanguageDto } from './dto/create-language.dto';
import { UpdateLanguageDto } from './dto/update-language.dto';
import { successRes } from '../../common/helper/success-response';

@Injectable()
export class LanguagesService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createLanguageDto: CreateLanguageDto) {
    try {
      const language = await this.prisma.languages.create({
        data: createLanguageDto,
      });

      return successRes(language, 201);
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Bu til allaqachon mavjud');
      }
      throw error;
    }
  }

  async findAll() {
    const languages = await this.prisma.languages.findMany({
      orderBy: { id: 'asc' },
    });

    return successRes(languages);
  }

  async findOne(id: number) {
    const language = await this.prisma.languages.findUnique({
      where: { id },
    });

    if (!language) {
      throw new NotFoundException('Til topilmadi');
    }

    return successRes(language);
  }

  async update(id: number, updateLanguageDto: UpdateLanguageDto) {
    const existingLanguage = await this.prisma.languages.findUnique({
      where: { id },
    });

    if (!existingLanguage) {
      throw new NotFoundException('Til topilmadi');
    }

    try {
      const language = await this.prisma.languages.update({
        where: { id },
        data: updateLanguageDto,
      });

      return successRes(language);
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Bu til allaqachon mavjud');
      }
      throw error;
    }
  }

  async remove(id: number) {
    const existingLanguage = await this.prisma.languages.findUnique({
      where: { id },
    });

    if (!existingLanguage) {
      throw new NotFoundException('Til topilmadi');
    }

    await this.prisma.languages.delete({
      where: { id },
    });

    return successRes({ message: "Til muvaffaqiyatli o'chirildi" });
  }
}
