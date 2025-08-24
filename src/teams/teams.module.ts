import { Module } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';
import { SupabaseService } from '../supabase/supabase.service';

@Module({
  controllers: [TeamsController],
  providers: [TeamsService, SupabaseService],
  exports: [TeamsService],
})
export class TeamsModule {}