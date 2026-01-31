import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { ExamService } from '../../../services/exam/exam.service';
import { AuthResponse, Exam, ExamResult } from '../../../models/models';

@Component({
    selector: 'app-student-dashboard',
    templateUrl: './student-dashboard.component.html',
    styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
    user: AuthResponse | null = null;
    recentExams: Exam[] = [];
    recentResults: ExamResult[] = [];
    loading = true;

    stats = {
        totalExams: 0,
        completedExams: 0,
        averageScore: 0,
        passRate: 0
    };

    constructor(
        private authService: AuthService,
        private examService: ExamService
    ) { }

    ngOnInit(): void {
        this.user = this.authService.getCurrentUser();
        this.loadDashboardData();
    }

    loadDashboardData(): void {
        this.examService.getAvailableExams().subscribe(
            exams => {
                this.recentExams = exams.slice(0, 4);
                this.stats.totalExams = exams.length;
            }
        );

        this.examService.getMyResults().subscribe(
            results => {
                this.recentResults = results.slice(0, 5);
                this.stats.completedExams = results.length;

                if (results.length > 0) {
                    const totalScore = results.reduce((sum, r) => sum + r.percentage, 0);
                    this.stats.averageScore = Math.round(totalScore / results.length);

                    const passed = results.filter(r => r.passed).length;
                    this.stats.passRate = Math.round((passed / results.length) * 100);
                }

                this.loading = false;
            },
            () => {
                this.loading = false;
            }
        );
    }
}
