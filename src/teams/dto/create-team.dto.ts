import { IsNotEmpty, IsString, IsOptional, IsUrl , Matches} from 'class-validator';

export class CreateTeamDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  designation: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^emp_\d{3}$/, { message: 'emp_id must be in format "emp_123"' })
  emp_id: string;

  @IsOptional()
  @IsString()
  @IsUrl({}, { message: 'Image must be a valid URL' })
  image?: string;
}