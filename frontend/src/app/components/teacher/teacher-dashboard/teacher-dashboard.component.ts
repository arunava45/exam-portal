import { Component, OnInit } from '@angular/core';
import { ExamService } from '../../../services/exam/exam.service';
import { Exam } from '../../../models/models';

@Component({
    selector: 'app-teacher-dashboard',
    templateUrl: './teacher-dashboard.component.html',
    styleUrls: ['./teacher-dashboard.component.scss']
})
export class TeacherDashboardComponent implements OnInit {
    exams: Exam[] = [];
    loading = true;
    totalResults = 0;

    constructor(private examService: ExamService) { }

    ngOnInit(): void {
        this.loadExams();
    }

    loadExams(): void {
        this.examService.getAllExams().subscribe(
            exams => {
                this.exams = exams;
                this.loading = false;
            },
            () => {
                this.loading = false;
            }
        );
    }
}
