import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
    loginForm: FormGroup;
    loading = false;
    error = '';
    returnUrl: string;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.loginForm = this.fb.group({
            username: ['', [Validators.required, Validators.minLength(3)]],
            password: ['', [Validators.required, Validators.minLength(4)]]
        });
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '';
    }

    ngOnInit(): void {
        // Redirect if already logged in
        if (this.authService.isLoggedIn()) {
            this.redirectBasedOnRole();
        }
    }

    onSubmit(): void {
        if (this.loginForm.invalid) {
            return;
        }

        this.loading = true;
        this.error = '';

        this.authService.login(this.loginForm.value).subscribe(
            response => {
                this.loading = false;
                if (this.returnUrl) {
                    this.router.navigateByUrl(this.returnUrl);
                } else {
                    this.redirectBasedOnRole();
                }
            },
            error => {
                this.loading = false;
                this.error = (error.error && error.error.message) || 'Login failed. Please check your credentials.';
            }
        );
    }

    private redirectBasedOnRole(): void {
        const user = this.authService.getCurrentUser();
        if (user) {
            switch (user.role) {
                case 'ADMIN':
                    this.router.navigate(['/admin/dashboard']);
                    break;
                case 'TEACHER':
                    this.router.navigate(['/teacher/dashboard']);
                    break;
                case 'STUDENT':
                default:
                    this.router.navigate(['/student/dashboard']);
                    break;
            }
        }
    }
}
