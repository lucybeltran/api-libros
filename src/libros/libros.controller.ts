import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { LibrosService } from './libros.service';
import { CreateBookDto } from './dto/create-book.dto';

@Controller('libros')
export class LibrosController {
  constructor(private readonly service: LibrosService) {}

  @Post()
  create(@Body() dto: CreateBookDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: CreateBookDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}