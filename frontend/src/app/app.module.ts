import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Interceptors
import { AuthInterceptor } from './interceptors/auth.interceptor';

// Auth Components
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';

// Layout Components
import { DashboardLayoutComponent } from './components/layout/dashboard-layout/dashboard-layout.component';
import { SidebarComponent } from './components/layout/sidebar/sidebar.component';
import { HeaderComponent } from './components/layout/header/header.component';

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

// Shared Components
import { LoadingSpinnerComponent } from './components/shared/loading-spinner/loading-spinner.component';

@NgModule({
    declarations: [
        AppComponent,
        // Auth
        LoginComponent,
        RegisterComponent,
        // Layout
        DashboardLayoutComponent,
        SidebarComponent,
        HeaderComponent,
        // Student
        StudentDashboardComponent,
        ExamListComponent,
        TakeExamComponent,
        ExamResultComponent,
        MyResultsComponent,
        SubscriptionComponent,
        // Admin
        AdminDashboardComponent,
        ExamManagementComponent,
        CreateExamComponent,
        UploadQuestionsComponent,
        UserManagementComponent,
        PaymentSettingsComponent,
        // Teacher
        TeacherDashboardComponent,
        ViewResultsComponent,
        // Shared
        LoadingSpinnerComponent
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        BrowserAnimationsModule
    ],
    providers: [
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
