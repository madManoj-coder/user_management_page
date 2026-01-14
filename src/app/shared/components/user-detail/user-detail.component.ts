import { Component, OnInit } from '@angular/core';
import { User } from '../../model/user.model';
import { ActivatedRoute } from '@angular/router';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss']
})
export class UserDetailComponent implements OnInit {
  user!: User;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private service: UsersService
  ) {}

  ngOnInit(): void {
    this.loading = true;
    const id = +this.route.snapshot.params['id'];
    this.service.getUsers().subscribe(users => {
      this.user = users.find(u => u.id === id)!;
      this.loading = false;
    });
  }

  getUserInitials(): string {
    if (!this.user) return '';
    const names = this.user.name.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return this.user.name.substring(0, 2).toUpperCase();
  }
}
