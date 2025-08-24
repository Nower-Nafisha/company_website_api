import { Injectable, BadRequestException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { Team } from './entities/team.entity';
import { CreateTeamDto, UpdateTeamDto } from './dto';

@Injectable()
export class TeamsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(): Promise<Team[]> {
    const supabase = this.supabaseService.getServiceRoleClient();

    try {
      const { data, error } = await supabase
        .from('cw_teams') 
        .select('*');
        
      if (error) {
        console.error('Supabase query error:', error);
        throw new BadRequestException(error.message);
      }

      console.log('Supabase response data:', data);
      return data as Team[];
    } catch (err) {
      console.error('Unexpected error fetching teams:', err);
      throw new BadRequestException('Could not fetch teams');
    }
  }

  async create(createTeamDto: CreateTeamDto): Promise<Team> {
    const supabase = this.supabaseService.getServiceRoleClient();

    try {
      const { data, error } = await supabase
        .from('cw_teams')
        .insert([createTeamDto])
        .select()  
        .single();

      if (error) {
        console.error('Supabase insert error:', error);
        throw new BadRequestException(error.message);
      }

      console.log('Inserted team:', data);
      return data as Team;
    } catch (err) {
      console.error('Unexpected error creating team:', err);
      throw new BadRequestException('Could not create team');
    }
  }

async getTeamByEmpId(id: string) {
  try {
    const supabase = this.supabaseService.getServiceRoleClient(); // normal user access
const { data, error } = await supabase
  .from('cw_teams')
  .select('*')
  .eq('id', id)
  .single();

    if (error) {
      console.error('Get Team Error:', error.message);
      return { error: error.message };
    }

    if (!data) {
      console.log('No team found with id:', id);
      return { message: 'No team found' };
    }

    console.log('Team Data:', data);
    return data;
  } catch (err) {
    console.error('Unexpected Error:', err);
    throw err;
  }
}

async updateTeam(id: string, updateTeamDto: UpdateTeamDto) {
  try {
    const supabase = this.supabaseService.getServiceRoleClient(); // admin access
    const { data, error } = await supabase
      .from('cw_teams')
      .update(updateTeamDto)
      .eq('id', id) // যেটা update করতে চাও তার emp_id
      .select()
      .single();

    if (error) {
      console.error('Update Error:', error.message);
      return { error: error.message };
    }

    console.log('Updated Team:', data);
    return data;
  } catch (err) {
    console.error('Unexpected Error:', err);
    throw err;
  }
}

async deleteTeam(id: string) {
  try {
    const supabase = this.supabaseService.getServiceRoleClient(); // admin access
    const { data, error } = await supabase
      .from('cw_teams')
      .delete()
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Delete Error:', error.message);
      return { error: error.message };
    }

    console.log('Deleted Team:', data);
    return data;
  } catch (err) {
    console.error('Unexpected Error:', err);
    throw err;
  }
}


}
