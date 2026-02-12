import { Routes } from '@angular/router';
import { KanbanBoardComponent } from './features/kanban/kanban-board/kanban-board.component';
import { RolePlayersComponent } from './features/role-players/role-players.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { DeliverablesComponent } from './features/deliverables/deliverables.component';

export const routes: Routes = [
	{ path: 'kanban', component: KanbanBoardComponent },
	{ path: 'role-players', component: RolePlayersComponent },
	{ path: 'projects', component: ProjectsComponent },
	{ path: 'deliverables', component: DeliverablesComponent }
];
