import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Guards
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

// Auth Components
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';

// Layout
import { DashboardLayoutComponent } from './components/layout/dashboard-layout/dashboard-layout.component';

// Student Components
import { StudentDashboardComponent } from './components/student/student-dashboard/student-dashboard.component';
import { ExamListComponent } from './components/student/exam-list/exam-list.component';
import { TakeExamComponent } from './components/student/take-exam/take-exam.component';
import { ExamResultComponent } from './components/student/exam-result/exam-result.component';
import { MyResultsComponent } from './components/student/my-results/my-results.component';
import { SubscriptionComponent } from './components/student/subscription/subscription.component';

// Admin Components
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';
import { ExamManagementComponent } from './components/admin/exam-management/exam-management.component';
import { CreateExamComponent } from './components/admin/create-exam/create-exam.component';
import { UploadQuestionsComponent } from './components/admin/upload-questions/upload-questions.component';
import { UserManagementComponent } from './components/admin/user-management/user-management.component';
import { PaymentSettingsComponent } from './components/admin/payment-settings/payment-settings.component';

// Teacher Components
import { TeacherDashboardComponent } from './components/teacher/teacher-dashboard/teacher-dashboard.component';
import { ViewResultsComponent } from './components/teacher/view-results/view-results.component';

const routes: Routes = [
    // Auth Routes
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },

    // Student Routes
    {
        path: 'student',
        component: DashboardLayoutComponent,
        canActivate: [AuthGuard, RoleGuard],
        data: { role: 'STUDENT' },
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: StudentDashboardComponent },
            { path: 'exams', component: ExamListComponent },
            { path: 'exam/:id', component: TakeExamComponent },
            { path: 'result/:id', component: ExamResultComponent },
            { path: 'my-results', component: MyResultsComponent },
            { path: 'subscription', component: SubscriptionComponent }
        ]
    },

    // Admin Routes
    {
        path: 'admin',
        component: DashboardLayoutComponent,
        canActivate: [AuthGuard, RoleGuard],
        data: { role: 'ADMIN' },
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: AdminDashboardComponent },
            { path: 'exams', component: ExamManagementComponent },
            { path: 'exams/create', component: CreateExamComponent },
            { path: 'exams/:id/edit', component: CreateExamComponent },
            { path: 'exams/:id/questions', component: UploadQuestionsComponent },
            { path: 'users', component: UserManagementComponent },
            { path: 'payment-settings', component: PaymentSettingsComponent }
        ]
    },

    // Teacher Routes
    {
        path: 'teacher',
        component: DashboardLayoutComponent,
        canActivate: [AuthGuard, RoleGuard],
        data: { role: 'TEACHER' },
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: TeacherDashboardComponent },
            { path: 'results', component: ViewResultsComponent },
            { path: 'results/:examId', component: ViewResultsComponent }
        ]
    },

    // Fallback
    { path: '**', redirectTo: '/login' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
