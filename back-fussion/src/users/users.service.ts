import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { usuario } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<usuario> {
    return this.prisma.usuario.create({
      data: {
        nombre_completo: createUserDto.nombre_completo,
        dni: createUserDto.dni,
        email: createUserDto.email,
        password: createUserDto.password,
        // Usar el campo en inglés si existe, sino el español
        telefono: createUserDto.phone || createUserDto.telefono,
        edad: createUserDto.age || createUserDto.edad,
        condiciones_medicas: createUserDto.medicalConditions || createUserDto.condiciones_medicas,
      },
    });
  }

  async findByEmail(email: string): Promise<usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { email },
    });
  }
}