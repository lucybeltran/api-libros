import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Book)
    private readonly repo: Repository<Book>,
  ) {}

  // CREATE
  create(dto: CreateBookDto) {
    const book = this.repo.create(dto);
    return this.repo.save(book);
  }

  // READ ALL
  findAll() {
    return this.repo.find();
  }

  // READ ONE
  async findOne(id: number) {
    const book = await this.repo.findOneBy({ id });
    if (!book) {
      throw new NotFoundException('Libro no encontrado');
    }
    return book;
  }

  // UPDATE
  async update(id: number, dto: CreateBookDto) {
    const book = await this.findOne(id);
    Object.assign(book, dto);
    return this.repo.save(book);
  }

  // DELETE
  async remove(id: number) {
    const book = await this.findOne(id);
    return this.repo.remove(book);
  }
}