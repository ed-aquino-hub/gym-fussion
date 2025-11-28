import { RolUsuario } from '@prisma/client';

export class ClienteResponseDto {
  id: number;
  nombre_completo: string | null;
  dni: string | null;
  email: string;
  telefono: string | null;
  edad: number | null;
  condiciones_medicas: string | null;
  rol: RolUsuario;
  puntos: number;
  nivel: number;
  foto_perfil_url: string | null;
  createdAt: Date;
  updatedAt: Date;
  membresia_activa: boolean;

  constructor(partial: Partial<ClienteResponseDto>) {
    Object.assign(this, partial);
  }
}