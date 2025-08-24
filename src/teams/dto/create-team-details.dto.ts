import { IsOptional, IsObject } from 'class-validator';

export class CreateTeamDetailsDto {
  @IsOptional()
  @IsObject()
  address?: Record<string, any>; // flexible JSON
}
