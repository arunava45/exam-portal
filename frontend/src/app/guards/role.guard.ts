import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

@Injectable({
    providedIn: 'root'
})
export class RoleGuard implements CanActivate {

    constructor(private authService: AuthService, private router: Router) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
        const expectedRole = route.data.role;
        const currentUser = this.authService.getCurrentUser();

        if (currentUser && currentUser.role === expectedRole) {
            return true;
        }

        // Redirect based on user role
        if (currentUser) {
            switch (currentUser.role) {
                case 'ADMIN':
                    this.router.navigate(['/admin/dashboard']);
                    break;
                case 'TEACHER':
                    this.router.navigate(['/teacher/dashboard']);
                    break;
                case 'STUDENT':
                    this.router.navigate(['/student/dashboard']);
                    break;
                default:
                    this.router.navigate(['/login']);
            }
        } else {
            this.router.navigate(['/login']);
        }

        return false;
    }
}
