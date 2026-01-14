import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { UserListComponent } from './user-list.component';
import { UsersService } from '../../services/users.service';
import { of, throwError } from 'rxjs';
import { User, StatusType, RoleType } from '../../model/user.model';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: UsersService;

  const mockUsers: User[] = [
    {
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'Sincere@april.biz',
      phone: '1-770-736-8031 x56442',
      website: 'hildegard.org',
      company: { name: 'Romaguera-Crona' },
      address: { city: 'Gwenborough' },
      status: 'Active' as StatusType,
      role: 'Admin' as RoleType
    },
    {
      id: 2,
      name: 'Ervin Howell',
      username: 'Antonette',
      email: 'Shanna@melissa.tv',
      phone: '010-692-6593 x09125',
      website: 'anastasia.net',
      company: { name: 'Deckow-Crist' },
      address: { city: 'Wisokyburgh' },
      status: 'In-Active' as StatusType,
      role: 'Staff' as RoleType
    },
    {
      id: 3,
      name: 'Clementine Bauch',
      username: 'Samantha',
      email: 'Nathan@yesenia.net',
      phone: '1-463-123-4447',
      website: 'ramiro.info',
      company: { name: 'Romaguera-Jacobson' },
      address: { city: 'McKenziehaven' },
      status: 'Active' as StatusType,
      role: 'Student' as RoleType
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserListComponent],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        FormsModule
      ],
      providers: [UsersService]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UsersService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch users on init', () => {
    spyOn(userService, 'getUsers').and.returnValue(of(mockUsers));
    
    component.ngOnInit();
    
    expect(userService.getUsers).toHaveBeenCalled();
    expect(component.users.length).toBe(3);
  });

  it('should filter users by search text', () => {
    component.users = mockUsers;
    component.searchText = 'Leanne';
    
    component.applyFilters();
    
    expect(component.filteredUsers.length).toBe(1);
    expect(component.filteredUsers[0].name).toBe('Leanne Graham');
  });

  it('should filter users by status', () => {
    component.users = mockUsers;
    component.statusFilter = 'Active';
    
    component.applyFilters();
    
    expect(component.filteredUsers.length).toBe(2);
    expect(component.filteredUsers.every(u => u.status === 'Active')).toBeTrue();
  });

  it('should filter users by role', () => {
    component.users = mockUsers;
    component.roleFilter = 'Admin';
    
    component.applyFilters();
    
    expect(component.filteredUsers.length).toBe(1);
    expect(component.filteredUsers[0].role).toBe('Admin');
  });

  it('should combine search, status, and role filters', () => {
    component.users = mockUsers;
    component.searchText = 'Clementine';
    component.statusFilter = 'Active';
    component.roleFilter = 'Student';
    
    component.applyFilters();
    
    expect(component.filteredUsers.length).toBe(1);
    expect(component.filteredUsers[0].name).toBe('Clementine Bauch');
  });

  it('should handle API errors', () => {
    spyOn(userService, 'getUsers').and.returnValue(throwError(() => new Error('API Error')));
    
    component.ngOnInit();
    
    expect(component.error).toBeTruthy();
    expect(component.loading).toBeFalse();
  });

  it('should calculate summary counts correctly', () => {
    component.users = mockUsers;
    
    const counts = component.getSummaryCounts();
    
    expect(counts.admins.total).toBe(1);
    expect(counts.staff.total).toBe(1);
    expect(counts.students.total).toBe(1);
    expect(counts.admins.active).toBe(1);
    expect(counts.staff.inactive).toBe(1);
  });

  it('should update filters on search change', () => {
    component.users = mockUsers;
    spyOn(component, 'applyFilters');
    
    component.onSearchChange();
    
    expect(component.applyFilters).toHaveBeenCalled();
  });

  it('should update filters on status tab click', () => {
    component.users = mockUsers;
    spyOn(component, 'applyFilters');
    
    component.onStatusTabClick('Active');
    
    expect(component.statusFilter).toBe('Active');
    expect(component.applyFilters).toHaveBeenCalled();
  });

  it('should update filters on role select', () => {
    component.users = mockUsers;
    spyOn(component, 'applyFilters');
    
    component.onRoleSelect('Staff');
    
    expect(component.roleFilter).toBe('Staff');
    expect(component.showRoleDropdown).toBeFalse();
    expect(component.applyFilters).toHaveBeenCalled();
  });
});
