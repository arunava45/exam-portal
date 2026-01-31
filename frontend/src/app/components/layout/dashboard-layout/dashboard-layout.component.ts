import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { AuthResponse } from '../../../models/models';

@Component({
    selector: 'app-dashboard-layout',
    templateUrl: './dashboard-layout.component.html',
    styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent implements OnInit {
    currentUser: AuthResponse | null = null;
    sidebarOpen = true;

    constructor(private authService: AuthService) { }

    ngOnInit(): void {
        this.currentUser = this.authService.getCurrentUser();
    }

    toggleSidebar(): void {
        this.sidebarOpen = !this.sidebarOpen;
    }
}
