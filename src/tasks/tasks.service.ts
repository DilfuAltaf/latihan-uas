import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Tasks } from './tasks.entity';
import { ResponseSuccess } from 'src/utils/interface.response';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Tasks)
    private readonly tasksRepository: Repository<Tasks>,
  ) {}

  async createTasks(payload: any): Promise<ResponseSuccess> {
    try {
      //jika berhasil
      const res = await this.tasksRepository.save({
        title: payload.title,
        assign_to: payload.assign_to,
        description: payload.description,
        status: payload.status,
        priority: payload.priority,
        due_date: payload.due_date,
      });

      return {
        status: 'Succses',
        message: 'Berhasil menambahkan',
        data: res,
      };
    } catch (err) {
      //jika ada error
      throw new HttpException('Ada Kesalahan', HttpStatus.BAD_REQUEST);
    }
  }

  async createBulkTasks(payload: any): Promise<ResponseSuccess> {
    try {
      let berhasil = 0;
      let gagal = 0;

      await Promise.all(
        payload.data.map(async (item) => {
          try {
            await this.tasksRepository.save(item);
            berhasil++;
          } catch {
            gagal++;
          }
        }),
      );

      return {
        status: 'Succses',
        message: `Data berhasil ditambahkan sebanyak ${berhasil}, dan gagal ${gagal}`,
      };
    } catch (err) {
      throw new HttpException('Ada Kesalahan', HttpStatus.BAD_REQUEST);
    }
  }

  async getTasks(Query: any): Promise<ResponseSuccess> {
    const {
      keyword,
      title,
      assign_to,
      description,
      status,
      priority,
      due_date,
      page = 1,
      limit = 10,
    } = Query;

    const filterQuery: any = {};
    const keywordQuery: any[] = [];

    if (keyword) {
      keywordQuery.push(
        { title: Like(`%${keyword}%`) },
        { assign_to: Like(`%${keyword}%`) },
        { description: Like(`%${keyword}%`) },
        { status: Like(`%${keyword}%`) },
        { priority: Like(`%${keyword}%`) },
        { due_date: Like(`%${keyword}%`) },
      );
    }

    if (title) filterQuery.title = Like(`%${title}%`);
    if (assign_to) filterQuery.assign_to = Like(`%${assign_to}%`);
    if (description) filterQuery.description = Like(`%${description}%`);
    if (status) filterQuery.status = Like(`%${status}%`);
    if (priority) filterQuery.priority = Like(`%${priority}%`);
    if (due_date) filterQuery.due_date = Like(`%${due_date}%`);

    const take = Number(limit);
    const skip = (Number(page) - 1) * take;

    const whereCondition =
      keywordQuery.length > 0
        ? keywordQuery // OR search
        : filterQuery; // AND search

    const [data, total] = await this.tasksRepository.findAndCount({
      where: whereCondition,
      take,
      skip,
      order: { id: 'DESC' },
    });

    return {
      status: 'Success',
      message: 'List latihan berhasil diambil',
      data,
      meta: {
        total,
        page: Number(page),
        limit: take,
        lastPage: Math.ceil(total / take),
      },
    };
  }

  async getDetail(id: number): Promise<ResponseSuccess> {
    const res = await this.tasksRepository.findOne({
      where: {
        id: id,
      },
    });

    if (!res) {
      throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
    }

    return {
      status: 'Succses',
      message: 'Detail',
      data: res,
    };
  }

  async updateTasks(id: number, payload: any): Promise<ResponseSuccess> {
    const update = await this.tasksRepository.update(
      {
        id: id,
      },
      {
        ...payload,
        updated_at: new Date(),
      },
    );

    if (!update.affected) {
      throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
    }

    return {
      status: 'Succses',
      message: 'Update berhasil',
      data: update,
    };
  }

  async deleteTasks(id: number): Promise<ResponseSuccess> {
    const res = await this.tasksRepository.delete(id);

    if (!res.affected) {
      throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
    }

    return {
      status: 'Succses',
      message: 'Delete berhasil',
      data: res,
    };
  }
}
