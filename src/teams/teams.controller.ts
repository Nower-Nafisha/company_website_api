
import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { TeamsService } from './teams.service';
import { Team } from './entities/team.entity';
import { CreateTeamDto, UpdateTeamDto } from './dto';

@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Get()
  async findAll(): Promise<Team[]> {
    return this.teamsService.findAll();
  }

   @Post()
  async create(@Body() createTeamDto: CreateTeamDto): Promise<Team> {
    return this.teamsService.create(createTeamDto);
  }

  // ------------------ GET BY EMP_ID ------------------
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Team> {
    return this.teamsService.getTeamByEmpId(id);
  }

  // ------------------ UPDATE ------------------
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTeamDto: UpdateTeamDto,
  ): Promise<Team> {
    return this.teamsService.updateTeam(id, updateTeamDto);
  }

  // ------------------ DELETE ------------------
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    return this.teamsService.deleteTeam(id);
  }
}
