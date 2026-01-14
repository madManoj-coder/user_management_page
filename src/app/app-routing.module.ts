import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './shared/components/user-list/user-list.component';
import { UserDetailComponent } from './shared/components/user-detail/user-detail.component';
import { CreateStaffComponent } from './shared/components/create-staff/create-staff.component';

const routes: Routes = [
  { path: 'users', component: UserListComponent },
  { path: 'users/create-staff', component: CreateStaffComponent },
  { path: 'users/:id', component: UserDetailComponent },
  { path: '', redirectTo: 'users', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
