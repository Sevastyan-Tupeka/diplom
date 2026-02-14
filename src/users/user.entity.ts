import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Event } from 'src/events/events.entity';
import { Subscription } from 'src/subscriptions/subscriptions.entity';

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
}
