// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-kanban-board',
//   imports: [],
//   templateUrl: './kanban-board.component.html',
//   styleUrl: './kanban-board.component.scss'
// })
// export class KanbanBoardComponent {

// }

import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DeliverableService } from '../../../core/services/deliverable.service';
import { RolePlayerService } from '../../../core/services/role-player.service';
import { Deliverable } from '../../../core/models/deliverable.model';
import { RolePlayer } from '../../../core/models/role-player.model';
import { Phase } from '../../../core/models/phase.enum';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './kanban-board.component.html',
  styleUrls: ['./kanban-board.component.scss']
})
export class KanbanBoardComponent implements OnDestroy {
  phases = Object.values(Phase);
  deliverables: Deliverable[] = [];
  rolePlayers: RolePlayer[] = [];
  private subs: Subscription[] = [];

  constructor(private deliverableSvc: DeliverableService, private rolePlayerSvc: RolePlayerService) {
    this.subs.push(this.deliverableSvc.deliverables$.subscribe(ds => (this.deliverables = ds)));
    this.subs.push(this.rolePlayerSvc.rolePlayers$.subscribe(rp => (this.rolePlayers = rp)));
  }

  itemsFor(phase: Phase) {
    return this.deliverables.filter(d => d.phase === phase);
  }

  move(id: string, phase: Phase) {
    this.deliverableSvc.moveDeliverable(id, phase);
  }

  assignRolePlayer(id: string, rolePlayerId: string) {
    this.deliverableSvc.updateDeliverable(id, { assignedToRolePlayerId: rolePlayerId || undefined });
  }

  getRolePlayerName(rolePlayerId: string | undefined) {
    if (!rolePlayerId) return 'Unassigned';
    return this.rolePlayers.find(rp => rp.id === rolePlayerId)?.name || 'Unknown';
  }

  ngOnDestroy(): void {
    this.subs.forEach(sub => sub?.unsubscribe());
  }
}
