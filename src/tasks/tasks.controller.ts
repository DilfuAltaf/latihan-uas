import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private TasksService: TasksService) {}

  @Post('create')
  createTasks(@Body() payload: any) {
    return this.TasksService.createTasks(payload);
  }

  @Post('create-bulk')
  createBulkTasks(@Body() payload: any) {
    return this.TasksService.createBulkTasks(payload);
  }

  @Get('list')
  getTasks(@Query() query: any) {
    return this.TasksService.getTasks(query);
  }

  @Get('detail/:id')
  getDetail(@Param('id') id: number) {
    return this.TasksService.getDetail(id);
  }

  @Put('update/:id')
  updateTasks(@Param('id') id: number, @Body() payload: any) {
    return this.TasksService.updateTasks(id, payload);
  }

  @Delete('delete/:id')
  deleteTasks(@Param('id') id: number) {
    return this.TasksService.deleteTasks(id);
  }
}
