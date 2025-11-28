import { IsEmail, IsString, IsOptional, IsInt, Min, Max } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsOptional()
  nombre_completo?: string;

  @IsString()
  @IsOptional()
  dni?: string;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  // Campos en español (correctos)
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

  // Campos en inglés (para compatibilidad temporal)
  @IsString()
  @IsOptional()
  phone?: string;

  @IsInt()
  @Min(1)
  @Max(120)
  @IsOptional()
  age?: number;

  @IsString()
  @IsOptional()
  medicalConditions?: string;
}