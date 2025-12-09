import { Entity, BaseEntity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum status {
  CREATED = 'created',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  PROBLEM = 'problem',
}

export enum priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

@Entity()
export class Tasks extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  assign_to: string;

  @Column()
  description: string;

  @Column({
    type: 'enum',
    enum: status,
    default: status.CREATED,
  })
  status: status;

  @Column({
    type: 'enum',
    enum: priority,
    default: priority.MEDIUM,
  })
  priority: priority;

  @Column()
  due_date: Date;

  @Column()
  problem_description: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;
}
