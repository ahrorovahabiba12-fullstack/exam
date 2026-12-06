import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { LanguagesService } from './languages.service';
import { CreateLanguageDto } from './dto/create-language.dto';
import { UpdateLanguageDto } from './dto/update-language.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';
import { AccessPermissions } from '../../common/decorator/access-permissions.decorator';
import { Resources, Actions } from '../../common/enum';
import { ApiCookieAuth } from '@nestjs/swagger';

@ApiCookieAuth('accessToken')
@UseGuards(AuthGuard, PermissionsGuard)
@Controller('languages')
export class LanguagesController {
  constructor(private readonly languagesService: LanguagesService) {}

  @Post()
  @AccessPermissions(Resources.LANGUAGE, Actions.CREATE)
  create(@Body() createLanguageDto: CreateLanguageDto) {
    return this.languagesService.create(createLanguageDto);
  }

  @Get()
  @AccessPermissions(Resources.LANGUAGE, Actions.READ)
  findAll() {
    return this.languagesService.findAll();
  }

  @Get(':id')
  @AccessPermissions(Resources.LANGUAGE, Actions.READ)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.languagesService.findOne(id);
  }

  @Patch(':id')
  @AccessPermissions(Resources.LANGUAGE, Actions.UPDATE)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateLanguageDto: UpdateLanguageDto) {
    return this.languagesService.update(id, updateLanguageDto);
  }

  @Delete(':id')
  @AccessPermissions(Resources.LANGUAGE, Actions.DELETE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.languagesService.remove(id);
  }
}
