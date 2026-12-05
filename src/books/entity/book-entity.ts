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
import type { Relation } from "typeorm";
import { Category } from "../../categories/entities/category.entity.js";
import { Publisher } from "../../publishers/entities/publisher.entity.js";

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

    @ManyToOne(() => Category, (category) => category.books, {
        onDelete: 'SET NULL',
        nullable: true,
    })
    @JoinColumn({ name: 'category_id' })
    category: Relation<Category> | null;

    @ManyToOne(() => Publisher, (publisher) => publisher.books)
    @JoinColumn({ name: "publisher_id" })
    publisher!: Relation<Publisher>;

    @CreateDateColumn({ name: "created_at" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at" })
    updatedAt: Date;

    @DeleteDateColumn({ name: "deleted_at", nullable: true })
    deletedAt: Date | null;
}