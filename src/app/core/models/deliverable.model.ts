import { Phase } from './phase.enum';

export interface Deliverable {
  id: string;
  title: string;
  description?: string;
  projectId?: string;
  phase: Phase;
  assignedToRolePlayerId?: string;
}