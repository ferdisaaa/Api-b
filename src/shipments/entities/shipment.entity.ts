import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToOne,
    JoinColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Order } from '../../orders/entities/order.entity.js';

@Entity('shipments')
export class Shipment {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @OneToOne(() => Order, (order) => order.shipment)
    @JoinColumn({ name: 'order_id' })
    order!: Relation<Order>;

    @Column({ name: 'tracking_number', type: 'varchar', nullable: true })
    trackingNumber?: string;

    @Column({ type: 'varchar', default: 'pending' })
    status!: string;

    @Column({ name: 'shipped_at', type: 'timestamp', nullable: true })
    shippedAt?: Date;

    @Column({ name: 'delivered_at', type: 'timestamp', nullable: true })
    deliveredAt?: Date;
}