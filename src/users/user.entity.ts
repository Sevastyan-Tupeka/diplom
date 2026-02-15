import { Column, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Event } from '../events/events.entity';
import { Subscription } from '../subscriptions/subscriptions.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Column()
  password: string;

  @Column({ default: 'user' })
  role: 'user' | 'admin';

  @OneToMany(() => Event, (e) => e.creator)
  events: Event[];

  @OneToMany(() => Subscription, (s) => s.user)
  subscriptions: Subscription[];

  @DeleteDateColumn()
  deleteAt: Date
}
