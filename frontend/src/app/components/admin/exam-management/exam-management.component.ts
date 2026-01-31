import { Component, OnInit } from '@angular/core';
import { ExamService } from '../../../services/exam/exam.service';
import { Exam } from '../../../models/models';

@Component({
    selector: 'app-exam-management',
    templateUrl: './exam-management.component.html',
    styleUrls: ['./exam-management.component.scss']
})
export class ExamManagementComponent implements OnInit {
    exams: Exam[] = [];
    loading = true;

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

    deleteExam(exam: Exam): void {
        if (confirm(`Are you sure you want to delete "${exam.title}"?`)) {
            this.examService.deleteExam(exam.id).subscribe(
                () => {
                    this.exams = this.exams.filter(e => e.id !== exam.id);
                },
                error => {
                    alert('Failed to delete exam');
                }
            );
        }
    }
}
