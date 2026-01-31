import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';
import { AuthResponse } from '../../../models/models';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
    @Input() user: AuthResponse | null = null;
    @Input() sidebarOpen = true;
    @Output() toggleSidebar = new EventEmitter<void>();

    dropdownOpen = false;

    constructor(private authService: AuthService, private router: Router) { }

    onToggleSidebar(): void {
        this.toggleSidebar.emit();
    }

    toggleDropdown(): void {
        this.dropdownOpen = !this.dropdownOpen;
    }

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}
