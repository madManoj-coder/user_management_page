import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { StatusType, User, RoleType } from '../../model/user.model';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];

  searchText = '';
  statusFilter: StatusType | 'Left Out' = 'All';
  roleFilter: RoleType | 'All' = 'All';

  statusTabs: (StatusType | 'Left Out')[] = ['All', 'Active', 'In-Active'];
  roleOptions: (RoleType | 'All')[] = ['All', 'Admin', 'Staff', 'Student'];

  loading = false;
  error: string | null = null;

  showRoleDropdown = false;

  constructor(
    private userService: UsersService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  get hasActiveUsers(): boolean {
  return this.filteredUsers?.some(user => user.status === 'Active');
}


  fetchUsers(): void {
    this.loading = true;
    this.error = null;

    this.userService.getUsers().subscribe({
      next: (users: User[]) => {
        this.users = users;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load users. Please try again.';
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onStatusTabClick(status: StatusType | 'Left Out'): void {
    this.statusFilter = status;
    this.applyFilters();
  }

  onRoleSelect(role: RoleType | 'All'): void {
    this.roleFilter = role;
    this.showRoleDropdown = false;
    this.applyFilters();
  }

  getRoleDisplayName(role: RoleType | 'All'): string {
    if (role === 'All') return 'All Roles';
    const roleMap: { [key: string]: string } = {
      'Admin': 'Hostel Admins',
      'Staff': 'Hostel Staff',
      'Student': 'Hostel Students'
    };
    return roleMap[role] || role;
  }

  toggleRoleDropdown(): void {
    this.showRoleDropdown = !this.showRoleDropdown;
  }

  applyFilters(): void {
    const searchTextLower = this.searchText.toLowerCase();

    this.filteredUsers = this.users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTextLower) ||
        user.username.toLowerCase().includes(searchTextLower);

      let matchesStatus = true;
      if (this.statusFilter === 'All') {
        matchesStatus = true;
      } else if (this.statusFilter === 'Active') {
        matchesStatus = user.status === 'Active';
      } else if (this.statusFilter === 'In-Active') {
        matchesStatus = user.status === 'In-Active';
      } else if (this.statusFilter === 'Left Out') {
        // For now, treat Left Out same as In-Active
        matchesStatus = user.status === 'In-Active';
      }

      const matchesRole =
        this.roleFilter === 'All' || user.role === this.roleFilter;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }

  getSummaryCounts() {
    const admins = this.users.filter(u => u.role === 'Admin');
    const staff = this.users.filter(u => u.role === 'Staff');
    const students = this.users.filter(u => u.role === 'Student');

    return {
      admins: {
        total: admins.length,
        active: admins.filter(u => u.status === 'Active').length,
        inactive: admins.filter(u => u.status === 'In-Active').length
      },
      staff: {
        total: staff.length,
        active: staff.filter(u => u.status === 'Active').length,
        inactive: staff.filter(u => u.status === 'In-Active').length
      },
      students: {
        total: students.length,
        active: students.filter(u => u.status === 'Active').length,
        inactive: students.filter(u => u.status === 'In-Active').length
      }
    };
  }

  onViewProfile(userId: number): void {
    this.router.navigate(['/users', userId]);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-management__role-filter')) {
      this.showRoleDropdown = false;
    }
  }
}
