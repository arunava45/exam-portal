import { Component, OnInit } from '@angular/core';
import { ExamService } from '../../../services/exam/exam.service';
import { UserService } from '../../../services/user/user.service';
import { PaymentService } from '../../../services/payment/payment.service';

@Component({
    selector: 'app-admin-dashboard',
    templateUrl: './admin-dashboard.component.html',
    styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
    stats = {
        totalExams: 0,
        totalStudents: 0,
        totalTeachers: 0,
        totalPayments: 0
    };
    recentExams: any[] = [];
    loading = true;

    constructor(
        private examService: ExamService,
        private userService: UserService,
        private paymentService: PaymentService
    ) { }

    ngOnInit(): void {
        this.loadDashboardData();
    }

    loadDashboardData(): void {
        this.examService.getAllExams().subscribe(exams => {
            this.stats.totalExams = exams.length;
            this.recentExams = exams.slice(0, 5);
        });

        this.userService.getStudents().subscribe(students => {
            this.stats.totalStudents = students.length;
        });

        this.userService.getTeachers().subscribe(teachers => {
            this.stats.totalTeachers = teachers.length;
        });

        this.paymentService.getAllPayments().subscribe(payments => {
            this.stats.totalPayments = payments.filter(p => p.status === 'SUCCESS').length;
            this.loading = false;
        }, () => {
            this.loading = false;
        });
    }
}
