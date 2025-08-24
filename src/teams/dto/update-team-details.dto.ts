import { IsOptional, IsObject } from 'class-validator';

export class UpdateTeamDetailsDto {
  @IsOptional()
  @IsObject()
  address?: Record<string, any>;
}
