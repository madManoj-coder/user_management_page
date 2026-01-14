import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SidebarService } from '../../services/sidebar.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  showAddUsersDropdown = false;
  isMobile = false;

  constructor(
    private sidebarService: SidebarService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.checkMobile();
  }

  @HostListener('window:resize', ['$event'])
  onResize(): void {
    this.checkMobile();
  }

  checkMobile(): void {
    this.isMobile = window.innerWidth <= 1024;
  }

  toggleSidebar(): void {
    this.sidebarService.toggle();
  }

  toggleAddUsersDropdown(): void {
    this.showAddUsersDropdown = !this.showAddUsersDropdown;
  }

  closeDropdown(): void {
    this.showAddUsersDropdown = false;
  }

  navigateToCreateStaff(): void {
    this.closeDropdown();
    this.router.navigate(['/users/create-staff']);
  }

  navigateToCreateStudent(): void {
    this.closeDropdown();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.header__actions')) {
      this.showAddUsersDropdown = false;
    }
  }
}
