import { 
  Controller, 
  Get, 
  Put, 
  Delete, 
  Param, 
  Body, 
  UseGuards, 
  Query,
  ParseIntPipe 
} from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { ClienteResponseDto } from './dto/cliente-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('clientes')
@UseGuards(JwtAuthGuard)
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  async findAll(): Promise<ClienteResponseDto[]> {
    return this.clientesService.findAll();
  }

  @Get('search')
  async search(@Query('q') query: string): Promise<ClienteResponseDto[]> {
    return this.clientesService.search(query);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<ClienteResponseDto> {
    return this.clientesService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateClienteDto: UpdateClienteDto
  ): Promise<ClienteResponseDto> {
    return this.clientesService.update(id, updateClienteDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
    await this.clientesService.remove(id);
    return { message: 'Cliente eliminado correctamente' };
  }

  @Get(':id/asistencias')
  async getAsistencias(@Param('id', ParseIntPipe) id: number) {
    return this.clientesService.getAsistencias(id);
  }

  @Get(':id/estadisticas')
  async getEstadisticas(@Param('id', ParseIntPipe) id: number) {
    return this.clientesService.getEstadisticas(id);
  }
}