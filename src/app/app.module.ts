import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { KanbanBoardComponent } from './features/kanban/kanban-board/kanban-board.component';
import { RolePlayersComponent } from './features/role-players/role-players.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { DeliverablesComponent } from './features/deliverables/deliverables.component';

const routes: Routes = [
  { path: '', redirectTo: 'kanban', pathMatch: 'full' },
  { path: 'kanban', component: KanbanBoardComponent },
  { path: 'role-players', component: RolePlayersComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'deliverables', component: DeliverablesComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
