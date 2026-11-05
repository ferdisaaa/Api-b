import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Book } from "../../books/entity/book-entity.js";

@Entity({ name: 'categories' })
export class Category {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 100, unique: true }) 
    nama: string;

    // Relasi One-to-Many ke Book
    @OneToMany(() => Book, (book) => book.category, { // Perbaikan: menunjuk ke book.category
        cascade: true,
    })
    books: Book[];

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updateAt: Date;
}