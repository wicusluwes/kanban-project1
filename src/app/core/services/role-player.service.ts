import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { RolePlayer } from '../models/role-player.model';

@Injectable({ providedIn: 'root' })
export class RolePlayerService {
  private subject = new BehaviorSubject<RolePlayer[]>([
    { id: '1', name: 'Manager', role: 'Project Manager' },
    { id: '2', name: 'Technician', role: 'Senior Technician' },
    { id: '3', name: 'Administrator', role: 'System Administrator' }
  ]);

  readonly rolePlayers$ = this.subject.asObservable();

  getSnapshot() {
    return this.subject.getValue();
  }

  addRolePlayer(input: Partial<RolePlayer>) {
    const list = this.getSnapshot();
    const newItem: RolePlayer = {
      id: Date.now().toString(),
      name: input.name || 'Untitled',
      role: input.role || ''
    };
    this.subject.next([newItem, ...list]);
  }

  updateRolePlayer(id: string, patch: Partial<RolePlayer>) {
    const list = this.getSnapshot().map(rp => rp.id === id ? { ...rp, ...patch } : rp);
    this.subject.next(list);
  }

  deleteRolePlayer(id: string) {
    const list = this.getSnapshot().filter(rp => rp.id !== id);
    this.subject.next(list);
  }
}
