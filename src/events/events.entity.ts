import { Subscription } from 'src/subscriptions/subscriptions.entity';
import { User } from 'src/users/user.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  title: string;

  @Column({ length: 600 })
  description: string;

  @Column({ type: 'timestamp' })
  endDate: Date;

  @ManyToOne(() => User, (user) => user.events)
  creator!: User;

  @OneToMany(() => Subscription, (subscription) => subscription.event)
  subscriptions!: Subscription[];

  @CreateDateColumn()
  createAt: Date;

  @UpdateDateColumn()
  updateAt: Date;

  @DeleteDateColumn({ nullable: true })
  deletedAt?: Date | null;
}
