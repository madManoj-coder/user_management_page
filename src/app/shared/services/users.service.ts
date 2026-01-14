import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { RoleType, StatusType, User } from '../model/user.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private readonly usersApi = `${environment.users}`;

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.usersApi).pipe(
      map((users: User[]) =>
        users.map((user: User) => ({
          ...user,
          status: this.getRandomStatus(),
          role: this.getRandomRole()
        }))
      )
    );
  }

  private getRandomStatus(): StatusType {
    return Math.random() > 0.5 ? 'Active' : 'In-Active';
  }

  private getRandomRole(): RoleType {
    const roles: RoleType[] = ['Admin', 'Staff', 'Student'];
    const index = Math.floor(Math.random() * roles.length);
    return roles[index];
  }
}

