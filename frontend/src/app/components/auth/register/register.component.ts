import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
    registerForm: FormGroup;
    loading = false;
    error = '';
    success = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.registerForm = this.fb.group({
            username: ['', [Validators.required, Validators.minLength(3)]],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', Validators.required],
            firstName: [''],
            lastName: [''],
            phone: [''],
            role: ['STUDENT']
        }, { validator: this.passwordMatchValidator });
    }

    ngOnInit(): void {
        if (this.authService.isLoggedIn()) {
            this.router.navigate(['/student/dashboard']);
        }
    }

    passwordMatchValidator(g: FormGroup) {
        const password = g.get('password');
        const confirmPassword = g.get('confirmPassword');
        return (password && confirmPassword && password.value === confirmPassword.value)
            ? null : { mismatch: true };
    }

    onSubmit(): void {
        if (this.registerForm.invalid) {
            return;
        }

        this.loading = true;
        this.error = '';

        const formData = { ...this.registerForm.value };
        delete formData.confirmPassword;

        this.authService.register(formData).subscribe(
            response => {
                this.loading = false;
                this.success = 'Registration successful! Redirecting...';
                setTimeout(() => {
                    this.redirectBasedOnRole(response);
                }, 1500);
            },
            error => {
                this.loading = false;
                this.error = (error.error && error.error.message) || 'Registration failed. Please try again.';
            }
        );
    }

    private redirectBasedOnRole(user: any): void {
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
