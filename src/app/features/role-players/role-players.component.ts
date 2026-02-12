import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RolePlayerService } from '../../core/services/role-player.service';
import { RolePlayer } from '../../core/models/role-player.model';

@Component({
  selector: 'app-role-players',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-players.component.html',
  styleUrls: ['./role-players.component.scss']
})
export class RolePlayersComponent {
  rolePlayers: RolePlayer[] = [];
  newName = '';
  newRole = '';
  editingId: string | null = null;
  editName = '';
  editRole = '';

  constructor(private svc: RolePlayerService) {
    this.svc.rolePlayers$.subscribe(rp => (this.rolePlayers = rp));
  }

  add() {
    if (!this.newName.trim()) return;
    this.svc.addRolePlayer({ name: this.newName.trim(), role: this.newRole.trim() });
    this.newName = '';
    this.newRole = '';
  }

  startEdit(rp: RolePlayer) {
    this.editingId = rp.id;
    this.editName = rp.name;
    this.editRole = rp.role;
  }

  saveEdit() {
    if (!this.editingId || !this.editName.trim()) return;
    this.svc.updateRolePlayer(this.editingId, {
      name: this.editName.trim(),
      role: this.editRole.trim()
    });
    this.editingId = null;
  }

  cancelEdit() {
    this.editingId = null;
  }

  delete(id: string) {
    if (confirm('Are you sure you want to delete this role player?')) {
      this.svc.deleteRolePlayer(id);
    }
  }
}
