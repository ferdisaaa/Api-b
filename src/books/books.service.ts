import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entity/book-entity.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepository: Repository<Book>,
  ) {}

  async findall(): Promise<Book[]> {
    return await this.bookRepository.find({
      order: { createdAt: 'DESC' }, // Perbaikan: createdAt (bukan CreatedAt)
    });
  }

  async findone(id: string): Promise<Book> {
    const book = await this.bookRepository.findOne({
      where: { id },
    });

    if (!book) {
      throw new NotFoundException(`Buku dengan id ${id} tidak ditemukan`);
    }

    return book;
  }

  async simpandata(createBookDto: CreateBookDto): Promise<Book> {
    const newBook: Book = this.bookRepository.create({
      title: createBookDto.title,
      author: createBookDto.author,
      isbn: createBookDto.isbn,
      publishedYear: createBookDto.publishedYear, // Perbaikan: publishedYear
      price: createBookDto.price, // Ditambahkan sesuai PDF
      stock: createBookDto.stock, // Ditambahkan sesuai PDF
      isAvailable: true,
    });

    return await this.bookRepository.save(newBook);
  }

  async updatedata(
    id: string,
    updateBookDto: UpdateBookDto,
  ): Promise<Book> {
    const book = await this.findone(id);

    // Menggabungkan data lama dengan data baru dari DTO
    Object.assign(book, updateBookDto);

    return await this.bookRepository.save(book);
  }

  async hapusdata(id: string): Promise<{ message: string }> {
    const book = await this.findone(id);

    await this.bookRepository.softRemove(book);

    return { message: `Buku dengan id ${id} berhasil dihapus` };
  }
}