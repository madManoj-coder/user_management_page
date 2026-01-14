import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../../model/user.model';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent {
  @Input() user!: User;
  @Output() viewProfile = new EventEmitter<number>();
  imageError = false;

  getAvatarUrl(): string {
    const name = encodeURIComponent(this.user.name);
    return `https://ui-avatars.com/api/?name=${name}&background=6f3cc3&color=ffffff&size=80&bold=true`;
  }

  onImageError(event: any): void {
    this.imageError = true;
    event.target.style.display = 'none';
  }

  getUserInitials(): string {
    const names = this.user.name.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return this.user.name.substring(0, 2).toUpperCase();
  }

  getRoleLabel(): string {
    const roleMap: { [key: string]: string } = {
      'Admin': 'ADMIN',
      'Staff': 'STAFF',
      'Student': 'STUDENT'
    };
    return roleMap[this.user.role] || this.user.role.toUpperCase();
  }

  formatId(id: number): string {
    return id.toString().padStart(2, '0');
  }

  formatUserId(id: number): string {
    return id.toString().padStart(6, '0');
  }

  onViewProfile(): void {
    this.viewProfile.emit(this.user.id);
  }
}
