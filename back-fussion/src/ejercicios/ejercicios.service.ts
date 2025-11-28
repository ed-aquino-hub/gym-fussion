import { Injectable } from '@nestjs/common';
import { CreateEjercicioDto } from './dto/create-ejercicio.dto';
import { UpdateEjercicioDto } from './dto/update-ejercicio.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EjerciciosService {
  constructor(private readonly prisma: PrismaService) {}

  create() {
    return 'This action adds a new ejercicio';
  }

  findAll() {
    return this.prisma.ejercicio.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} ejercicio`;
  }

  update(id: number) {
    return `This action updates a #${id} ejercicio`;
  }

  remove(id: number) {
    return `This action removes a #${id} ejercicio`;
  }
}
