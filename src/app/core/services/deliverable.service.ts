import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Deliverable } from '../models/deliverable.model';
import { Phase } from '../models/phase.enum';

@Injectable({ providedIn: 'root' })
export class DeliverableService {
  private subject = new BehaviorSubject<Deliverable[]>([
    { id: '1', title: 'Initial idea', description: 'Brainstorm', phase: Phase.Ideas },
    { id: '2', title: 'Scoping doc', description: 'Define scope', phase: Phase.Scoping },
    { id: '3', title: 'Prototype', description: 'MVP work', phase: Phase.WorkInProgress }
  ]);

  readonly deliverables$ = this.subject.asObservable();

  getSnapshot() {
    return this.subject.getValue();
  }

  addDeliverable(input: Partial<Deliverable>) {
    const list = this.getSnapshot();
    const newItem: Deliverable = {
      id: Date.now().toString(),
      title: input.title || 'Untitled',
      description: input.description,
      projectId: input.projectId,
      phase: input.phase || Phase.Ideas,
      assignedToRolePlayerId: input.assignedToRolePlayerId
    };
    this.subject.next([newItem, ...list]);
  }

  moveDeliverable(id: string, phase: Phase) {
    const list = this.getSnapshot().map(d => d.id === id ? { ...d, phase } : d);
    this.subject.next(list);
  }

  updateDeliverable(id: string, patch: Partial<Deliverable>) {
    const list = this.getSnapshot().map(d => d.id === id ? { ...d, ...patch } : d);
    this.subject.next(list);
  }

  deleteDeliverable(id: string) {
    const list = this.getSnapshot().filter(d => d.id !== id);
    this.subject.next(list);
  }
}
