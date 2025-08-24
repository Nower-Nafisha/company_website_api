// entities/team.entity.ts
export class Team {
  id: number;
  created_at: string;
  name: string;
  designation: string;
  emp_id: string;
  image: string | null;
}

// entities/team-details.entity.ts
export class TeamDetails {
  id: number;
  created_at: string;
  team_id: number;
  address: Record<string, any> | null;
}

// Combined response type
export type TeamWithDetails = Team & { details?: TeamDetails | null };
