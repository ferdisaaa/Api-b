import { Controller } from '@nestjs/common';
import { AuthorService } from './author.service.js';

@Controller('author')
export class AuthorController {
  constructor(private readonly authorService: AuthorService) {}
}
