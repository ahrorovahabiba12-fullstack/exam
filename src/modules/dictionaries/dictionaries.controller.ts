import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { DictionariesService } from './dictionaries.service';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';
import { AccessPermissions } from '../../common/decorator/access-permissions.decorator';
import { Resources, Actions } from '../../common/enum';
import { ApiCookieAuth } from '@nestjs/swagger';

@ApiCookieAuth('accessToken')
@UseGuards(AuthGuard, PermissionsGuard)
@Controller('dictionaries')
export class DictionariesController {
  constructor(private readonly dictionariesService: DictionariesService) {}

  @Post()
  @AccessPermissions(Resources.DICTIONARY, Actions.CREATE)
  create(@Body() createDictionaryDto: CreateDictionaryDto) {
    return this.dictionariesService.create(createDictionaryDto);
  }

  @Get()
  @AccessPermissions(Resources.DICTIONARY, Actions.READ)
  findAll() {
    return this.dictionariesService.findAll();
  }

  @Get(':id')
  @AccessPermissions(Resources.DICTIONARY, Actions.READ)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.dictionariesService.findOne(id);
  }

  @Patch(':id')
  @AccessPermissions(Resources.DICTIONARY, Actions.UPDATE)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDictionaryDto: UpdateDictionaryDto) {
    return this.dictionariesService.update(id, updateDictionaryDto);
  }

  @Delete(':id')
  @AccessPermissions(Resources.DICTIONARY, Actions.DELETE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.dictionariesService.remove(id);
  }
}
