import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../config/database/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Crypt } from '../../infrastructure/Crypt';
import { Roles } from '../../common/enum';
import { successRes } from '../../common/helper/success-response';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
  ) { }

  async create(createUserDto: CreateUserDto) {
    const existsUser = await this.prisma.users.findUnique({
      where: {
        username: createUserDto.username,
      },
    });

    if (existsUser) {
      throw new ConflictException('Username already exists');
    }

    const userRole = await this.prisma.roles.findUnique({
      where: {
        title: Roles.USER,
      },
    });

    if (!userRole) {
      throw new NotFoundException('USER role not found');
    }

    const hashedPassword = await Crypt.hash(
      createUserDto.password,
    );

    const user = await this.prisma.users.create({
      data: {
        username: createUserDto.username,
        first_name: createUserDto.first_name,
        last_name: createUserDto.last_name,
        profile_image: createUserDto.profile_image,
        gender: createUserDto.gender,
        birth_date: new Date(createUserDto.birth_date),
        password: hashedPassword,
        phone_number: createUserDto.phone_number,

        userRoles: {
          create: {
            role_id: userRole.id,
          },
        },
      },
      omit: {
        password: true,
      },
    });

    return successRes(user, 201);
  }

  async findAll() {
    const users = await this.prisma.users.findMany({
      omit: {
        password: true,
      },
    });

    return successRes(users);
  }

  async findOne(id: number) {
    const user = await this.prisma.users.findUnique({
      where: {
        id,
      },
      omit: {
        password: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return successRes(user);
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    await this.findOne(id);
    const user = await this.prisma.users.update({
      where: { id },
      data: { ...updateUserDto },
      omit: { password: true }
    });

    return successRes(user);
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.userRoles.deleteMany({ where: { user_id: id } });

    const user = await this.prisma.users.delete({ where: { id } });

    return successRes({});
  }
}