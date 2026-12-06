import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { PartsOfSpeechService } from './parts-of-speech.service';
import { CreatePartsOfSpeechDto } from './dto/create-parts-of-speech.dto';
import { UpdatePartsOfSpeechDto } from './dto/update-parts-of-speech.dto';
import { AuthGuard } from '../../common/guard/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guard/permissions.guard';
import { AccessPermissions } from '../../common/decorator/access-permissions.decorator';
import { Resources, Actions } from '../../common/enum';
import { ApiCookieAuth } from '@nestjs/swagger';

@ApiCookieAuth('accessToken')
@UseGuards(AuthGuard, PermissionsGuard)
@Controller('parts-of-speech')
export class PartsOfSpeechController {
  constructor(private readonly partsOfSpeechService: PartsOfSpeechService) {}

  @Post()
  @AccessPermissions(Resources.PART_OF_SPEECH, Actions.CREATE)
  create(@Body() createPartsOfSpeechDto: CreatePartsOfSpeechDto) {
    return this.partsOfSpeechService.create(createPartsOfSpeechDto);
  }

  @Get()
  @AccessPermissions(Resources.PART_OF_SPEECH, Actions.READ)
  findAll() {
    return this.partsOfSpeechService.findAll();
  }

  @Get(':id')
  @AccessPermissions(Resources.PART_OF_SPEECH, Actions.READ)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.partsOfSpeechService.findOne(id);
  }

  @Patch(':id')
  @AccessPermissions(Resources.PART_OF_SPEECH, Actions.UPDATE)
  update(@Param('id', ParseIntPipe) id: number, @Body() updatePartsOfSpeechDto: UpdatePartsOfSpeechDto) {
    return this.partsOfSpeechService.update(id, updatePartsOfSpeechDto);
  }

  @Delete(':id')
  @AccessPermissions(Resources.PART_OF_SPEECH, Actions.DELETE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.partsOfSpeechService.remove(id);
  }
}
