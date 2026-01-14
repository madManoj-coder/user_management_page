import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { SidebarService } from '../../services/sidebar.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit, OnDestroy {
  isMobile = false;
  isOpen = false;
  private subscription?: Subscription;

  menuItems = [
    { label: 'Dashboard', icon: '📊', route: '/dashboard' },
    { label: 'Users', icon: '👥', route: '/users', active: true },
    { label: 'Reports & Analytics', icon: '📈', route: '/reports' },
    { label: 'Emergency', icon: '🚨', route: '/emergency' },
    { label: 'Complaints', icon: '📝', route: '/complaints' },
    { label: 'Attendance', icon: '✓', route: '/attendance' },
    { label: 'Leaves', icon: '📅', route: '/leaves' },
    { label: 'Hostel Mess', icon: '🍽️', route: '/mess' },
    { label: 'Fees', icon: '💰', route: '/fees' },
    { label: 'Amenities', icon: '🏢', route: '/amenities' },
    { label: 'Inventory', icon: '📦', route: '/inventory' },
    { label: 'Visitors', icon: '👤', route: '/visitors' },
    { label: 'Community', icon: '👨‍👩‍👧‍👦', route: '/community' },
    { label: 'Laundry', icon: '👕', route: '/laundry' },
    { label: 'Rooms Allocation', icon: '🚪', route: '/rooms' },
    { label: 'Parcel', icon: '📮', route: '/parcel' }
  ];

  constructor(private sidebarService: SidebarService) {}

  @HostListener('window:resize', ['$event'])
  onResize(): void {
    this.checkMobile();
  }

  ngOnInit(): void {
    this.checkMobile();
    this.subscription = this.sidebarService.isOpen$.subscribe(isOpen => {
      this.isOpen = isOpen;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  checkMobile(): void {
    this.isMobile = window.innerWidth <= 1024;
    if (!this.isMobile) {
      this.isOpen = true;
    }
  }

  toggle(): void {
    this.sidebarService.toggle();
  }

  close(): void {
    if (this.isMobile) {
      this.sidebarService.close();
    }
  }
}
