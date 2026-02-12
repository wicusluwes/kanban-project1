import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DeliverableService } from '../../core/services/deliverable.service';
import { Deliverable } from '../../core/models/deliverable.model';
import { Phase } from '../../core/models/phase.enum';

@Component({
  selector: 'app-deliverables',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './deliverables.component.html',
  styleUrls: ['./deliverables.component.scss']
})
export class DeliverablesComponent {
  phases = Object.values(Phase);
  deliverables: Deliverable[] = [];
  newTitle = '';
  newDescription = '';
  newPhase: Phase = Phase.Ideas;
  editingId: string | null = null;
  editTitle = '';
  editDescription = '';
  editPhase: Phase = Phase.Ideas;

  constructor(private svc: DeliverableService) {
    this.svc.deliverables$.subscribe(ds => (this.deliverables = ds));
  }

  add() {
    if (!this.newTitle.trim()) return;
    this.svc.addDeliverable({ title: this.newTitle.trim(), description: this.newDescription, phase: this.newPhase });
    this.newTitle = '';
    this.newDescription = '';
    this.newPhase = Phase.Ideas;
  }

  setPhase(id: string, phase: Phase) {
    this.svc.moveDeliverable(id, phase);
  }

  startEdit(d: Deliverable) {
    this.editingId = d.id;
    this.editTitle = d.title;
    this.editDescription = d.description || '';
    this.editPhase = d.phase;
  }

  saveEdit() {
    if (!this.editingId || !this.editTitle.trim()) return;
    this.svc.updateDeliverable(this.editingId, {
      title: this.editTitle.trim(),
      description: this.editDescription.trim() || undefined,
      phase: this.editPhase
    });
    this.editingId = null;
  }

  cancelEdit() {
    this.editingId = null;
  }

  delete(id: string) {
    if (confirm('Are you sure you want to delete this deliverable?')) {
      const list = this.deliverables.filter(d => d.id !== id);
      // Update service by removing the item
      const current = this.deliverables;
      const updated = current.filter(d => d.id !== id);
      // Re-add all items except the deleted one
      this.svc.deleteDeliverable(id);
    }
  }
}
