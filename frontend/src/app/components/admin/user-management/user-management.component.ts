import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../services/user/user.service';
import { User } from '../../../models/models';

@Component({
    selector: 'app-user-management',
    templateUrl: './user-management.component.html',
    styleUrls: ['./user-management.component.scss']
})
export class UserManagementComponent implements OnInit {
    users: User[] = [];
    filteredUsers: User[] = [];
    loading = true;
    activeTab: 'all' | 'students' | 'teachers' = 'all';
    searchTerm = '';

    constructor(private userService: UserService) { }

    ngOnInit(): void {
        this.loadUsers();
    }

    loadUsers(): void {
        this.userService.getAllUsers().subscribe(
            users => {
                this.users = users;
                this.applyFilters();
                this.loading = false;
            },
            () => {
                this.loading = false;
            }
        );
    }

    setTab(tab: 'all' | 'students' | 'teachers'): void {
        this.activeTab = tab;
        this.applyFilters();
    }

    applyFilters(): void {
        let filtered = [...this.users];

        // Role filter
        if (this.activeTab === 'students') {
            filtered = filtered.filter(u => u.role === 'STUDENT');
        } else if (this.activeTab === 'teachers') {
            filtered = filtered.filter(u => u.role === 'TEACHER');
        }

        // Search filter
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(u =>
                u.username.toLowerCase().includes(term) ||
                u.email.toLowerCase().includes(term)
            );
        }

        this.filteredUsers = filtered;
    }

    onSearch(): void {
        this.applyFilters();
    }
}
