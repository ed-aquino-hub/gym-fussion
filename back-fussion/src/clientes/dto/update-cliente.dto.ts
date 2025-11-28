import { PartialType } from '@nestjs/mapped-types';
import { IsString, IsEmail, IsOptional, IsInt, Min, Max } from 'class-validator';

export class UpdateClienteDto {
  @IsString()
  @IsOptional()
  nombre_completo?: string;

  @IsString()
  @IsOptional()
  dni?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsInt()
  @Min(1)
  @Max(120)
  @IsOptional()
  edad?: number;

  @IsString()
  @IsOptional()
  condiciones_medicas?: string;

  @IsInt()
  @Min(0)
  @IsOptional()
  puntos?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  nivel?: number;

  @IsString()
  @IsOptional()
  foto_perfil_url?: string;
}