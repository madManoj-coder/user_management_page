import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UsersService } from './users.service';
import { User, StatusType, RoleType } from '../model/user.model';
import { environment } from 'src/environments/environment';

describe('UsersService', () => {
  let service: UsersService;
  let httpMock: HttpTestingController;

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
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UsersService]
    });
    service = TestBed.inject(UsersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch users from API', (done) => {
    const apiUsers = [
      {
        id: 1,
        name: 'Leanne Graham',
        username: 'Bret',
        email: 'Sincere@april.biz',
        phone: '1-770-736-8031 x56442',
        website: 'hildegard.org',
        company: { name: 'Romaguera-Crona' },
        address: { city: 'Gwenborough' }
      }
    ];

    service.getUsers().subscribe((users) => {
      expect(users.length).toBe(1);
      expect(users[0].id).toBe(1);
      expect(users[0].name).toBe('Leanne Graham');
      expect(users[0].status).toBeDefined();
      expect(['Active', 'In-Active']).toContain(users[0].status);
      expect(users[0].role).toBeDefined();
      expect(['Admin', 'Staff', 'Student']).toContain(users[0].role);
      done();
    });

    const req = httpMock.expectOne(environment.users);
    expect(req.request.method).toBe('GET');
    req.flush(apiUsers);
  });

  it('should enrich users with status and role', (done) => {
    const apiUsers = [
      {
        id: 1,
        name: 'Test User',
        username: 'testuser',
        email: 'test@example.com',
        phone: '123-456-7890',
        website: 'test.com',
        company: { name: 'Test Company' },
        address: { city: 'Test City' }
      }
    ];

    service.getUsers().subscribe((users) => {
      const user = users[0];
      expect(user.status).toBeDefined();
      expect(['Active', 'In-Active']).toContain(user.status);
      expect(user.role).toBeDefined();
      expect(['Admin', 'Staff', 'Student']).toContain(user.role);
      done();
    });

    const req = httpMock.expectOne(environment.users);
    req.flush(apiUsers);
  });

  it('should handle API errors gracefully', (done) => {
    service.getUsers().subscribe({
      next: () => fail('should have failed'),
      error: (error) => {
        expect(error).toBeTruthy();
        done();
      }
    });

    const req = httpMock.expectOne(environment.users);
    req.error(new ErrorEvent('Network error'));
  });
});
