import { Test, TestingModule } from '@nestjs/testing';
import { LibrosService } from './libros.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';

describe('LibrosService', () => {
  let service: LibrosService;
  let repo: Repository<Book>;

  const mockRepo = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOneBy: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LibrosService,
        {
          provide: getRepositoryToken(Book),
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<LibrosService>(LibrosService);
    repo = module.get<Repository<Book>>(getRepositoryToken(Book));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a book', async () => {
      const dto = { title: 'Test', author: 'Test', year: 2020 };
      const book = { id: 1, ...dto };

      mockRepo.create.mockReturnValue(book);
      mockRepo.save.mockResolvedValue(book);

      const result = await service.create(dto as any);
      expect(result).toEqual(book);
    });
  });

  describe('findAll', () => {
    it('should return all books', async () => {
      const books = [{ id: 1, title: 'Test', author: 'Test', year: 2020 }];

      mockRepo.find.mockResolvedValue(books);

      const result = await service.findAll();
      expect(result).toEqual(books);
    });
  });

  describe('findOne', () => {
    it('should return one book', async () => {
      const book = { id: 1, title: 'Test', author: 'Test', year: 2020 };

      mockRepo.findOneBy.mockResolvedValue(book);

      const result = await service.findOne(1);
      expect(result).toEqual(book);
    });

    it('should throw error if not found', async () => {
      mockRepo.findOneBy.mockResolvedValue(null);

      await expect(service.findOne(1)).rejects.toThrow();
    });
  });

  describe('remove', () => {
    it('should remove a book', async () => {
      const book = { id: 1 };

      mockRepo.findOneBy.mockResolvedValue(book);
      mockRepo.remove.mockResolvedValue(book);

      const result = await service.remove(1);
      expect(result).toEqual(book);
    });
  });
});