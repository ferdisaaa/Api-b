import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from "typeorm";
import { Category } from "../../category/entities/category.entity.js";

@Entity({ name: "books" })
export class Book {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "varchar", length: 65 })
    title: string;

    @Column({ type: "varchar", length: 100 })
    author: string;

    @Column({ type: "varchar", unique: true })
    isbn: string;

    @Column({ type: "int", default: 0 })
    publishedYear: number;

    @Column({ type: "boolean", default: true })
    isAvailable: boolean;

    @Column({ type: "decimal", precision: 12, scale: 2, default: 0 })
    price: number;

    @Column({ type: "int", default: 0 })
    stock: number;

    // --- TAMBAHKAN RELASI KE CATEGORY DI SINI ---
    @ManyToOne(() => Category, (category) => category.books, {
        onDelete: 'SET NULL',
        nullable: true,
    })
    @JoinColumn({ name: 'category_id' }) // Kolom foreign key di database
    category: Category;
    // -------------------------------------------

    @CreateDateColumn({ name: "created_at" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at" })
    updatedAt: Date;

    @DeleteDateColumn({ name: "deleted_at", nullable: true })
    deletedAt: Date | null;
}