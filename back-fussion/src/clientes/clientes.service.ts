import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { ClienteResponseDto } from './dto/cliente-response.dto';

@Injectable()
export class ClientesService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<ClienteResponseDto[]> {
    const clientes = await this.prisma.usuario.findMany({
      where: { rol: 'Cliente' },
      include: {
        membresias: {
          where: {
            fecha_fin: { gte: new Date() },
            estado: 'Activa'
          },
          take: 1
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return clientes.map(cliente => new ClienteResponseDto({
      ...cliente,
      membresia_activa: cliente.membresias.length > 0
    }));
  }

  async findOne(id: number): Promise<ClienteResponseDto> {
    const cliente = await this.prisma.usuario.findUnique({
      where: { id, rol: 'Cliente' },
      include: {
        membresias: {
          where: {
            fecha_fin: { gte: new Date() },
            estado: 'Activa'
          },
          take: 1
        },
        asistencias: {
          orderBy: { fecha: 'desc' },
          take: 10
        }
      }
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    return new ClienteResponseDto({
      ...cliente,
      membresia_activa: cliente.membresias.length > 0
    });
  }

  async search(query: string): Promise<ClienteResponseDto[]> {
    const clientes = await this.prisma.usuario.findMany({
      where: {
        rol: 'Cliente',
        OR: [
          { nombre_completo: { contains: query } },
          { email: { contains: query } },
          { dni: { contains: query } }
        ]
      },
      include: {
        membresias: {
          where: {
            fecha_fin: { gte: new Date() },
            estado: 'Activa'
          },
          take: 1
        }
      }
    });

    return clientes.map(cliente => new ClienteResponseDto({
      ...cliente,
      membresia_activa: cliente.membresias.length > 0
    }));
  }

  async update(id: number, updateClienteDto: UpdateClienteDto): Promise<ClienteResponseDto> {
    const cliente = await this.prisma.usuario.findUnique({
      where: { id, rol: 'Cliente' }
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    const updatedCliente = await this.prisma.usuario.update({
      where: { id },
      data: updateClienteDto,
      include: {
        membresias: {
          where: {
            fecha_fin: { gte: new Date() },
            estado: 'Activa'
          },
          take: 1
        }
      }
    });

    return new ClienteResponseDto({
      ...updatedCliente,
      membresia_activa: updatedCliente.membresias.length > 0
    });
  }

  async remove(id: number): Promise<void> {
    const cliente = await this.prisma.usuario.findUnique({
      where: { id, rol: 'Cliente' }
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    await this.prisma.usuario.delete({
      where: { id }
    });
  }

  async getAsistencias(id: number) {
    const cliente = await this.prisma.usuario.findUnique({
      where: { id, rol: 'Cliente' },
      include: {
        asistencias: {
          orderBy: { fecha: 'desc' },
          take: 50
        }
      }
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    return cliente.asistencias;
  }

  async getEstadisticas(id: number) {
    const cliente = await this.prisma.usuario.findUnique({
      where: { id, rol: 'Cliente' },
      include: {
        asistencias: {
          where: {
            fecha: {
              gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
            }
          }
        },
        ejercicios_completados: {
          include: {
            ejercicio: true
          },
          orderBy: { fecha_completado: 'desc' },
          take: 20
        },
        membresias: {
          where: {
            fecha_fin: { gte: new Date() },
            estado: 'Activa'
          },
          take: 1
        }
      }
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    const asistenciasEsteMes = cliente.asistencias.length;
    const puntosTotalesEjercicios = cliente.ejercicios_completados.reduce(
      (sum, ejercicio) => sum + ejercicio.ejercicio.puntos, 0
    );

    return {
      cliente: new ClienteResponseDto({
        ...cliente,
        membresia_activa: cliente.membresias.length > 0
      }),
      estadisticas: {
        asistenciasEsteMes,
        puntosTotalesEjercicios,
        totalEjerciciosCompletados: cliente.ejercicios_completados.length,
        nivelActual: cliente.nivel,
        puntosActual: cliente.puntos
      },
      ejerciciosRecientes: cliente.ejercicios_completados.slice(0, 10)
    };
  }
}