import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { MeaningsService } from './meanings.service';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';
import { AccessPermissions } from '../../common/decorator/access-permissions.decorator';
import { Resources, Actions } from '../../common/enum';
import { ApiCookieAuth } from '@nestjs/swagger';

@ApiCookieAuth('accessToken')
@UseGuards(AuthGuard, PermissionsGuard)
@Controller('meanings')
export class MeaningsController {
  constructor(private readonly meaningsService: MeaningsService) {}

  @Post()
  @AccessPermissions(Resources.MEANING, Actions.CREATE)
  create(@Body() createMeaningDto: CreateMeaningDto) {
    return this.meaningsService.create(createMeaningDto);
  }

  @Get()
  @AccessPermissions(Resources.MEANING, Actions.READ)
  findAll() {
    return this.meaningsService.findAll();
  }

  @Get(':id')
  @AccessPermissions(Resources.MEANING, Actions.READ)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.meaningsService.findOne(id);
  }

  @Patch(':id')
  @AccessPermissions(Resources.MEANING, Actions.UPDATE)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateMeaningDto: UpdateMeaningDto) {
    return this.meaningsService.update(id, updateMeaningDto);
  }

  @Delete(':id')
  @AccessPermissions(Resources.MEANING, Actions.DELETE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.meaningsService.remove(id);
  }
}
