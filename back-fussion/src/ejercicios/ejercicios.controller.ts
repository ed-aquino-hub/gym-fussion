import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { EjerciciosService } from './ejercicios.service';

@Controller('ejercicios')
export class EjerciciosController {
  constructor(private readonly ejerciciosService: EjerciciosService) {}

  @Post()
  create() {
    return this.ejerciciosService.create();
  }

  @Get()
  findAll() {
    return this.ejerciciosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ejerciciosService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
  ) {
    return this.ejerciciosService.update(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ejerciciosService.remove(+id);
  }
}