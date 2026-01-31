import { Component, Input } from '@angular/core';

interface NavItem {
    label: string;
    icon: string;
    route: string;
}

@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
    @Input() collapsed = false;
    @Input() userRole: string = 'STUDENT';

    studentNav: NavItem[] = [
        { label: 'Dashboard', icon: 'dashboard', route: '/student/dashboard' },
        { label: 'Exams', icon: 'assignment', route: '/student/exams' },
        { label: 'My Results', icon: 'assessment', route: '/student/my-results' },
        { label: 'Subscription', icon: 'card_membership', route: '/student/subscription' }
    ];

    teacherNav: NavItem[] = [
        { label: 'Dashboard', icon: 'dashboard', route: '/teacher/dashboard' },
        { label: 'View Results', icon: 'analytics', route: '/teacher/results' }
    ];

    adminNav: NavItem[] = [
        { label: 'Dashboard', icon: 'dashboard', route: '/admin/dashboard' },
        { label: 'Manage Exams', icon: 'quiz', route: '/admin/exams' },
        { label: 'Create Exam', icon: 'add_circle', route: '/admin/exams/create' },
        { label: 'Users', icon: 'people', route: '/admin/users' },
        { label: 'Payment Settings', icon: 'payments', route: '/admin/payment-settings' }
    ];

    get navItems(): NavItem[] {
        switch (this.userRole) {
            case 'ADMIN':
                return this.adminNav;
            case 'TEACHER':
                return this.teacherNav;
            default:
                return this.studentNav;
        }
    }
}
