import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ExamService } from '../../../services/exam/exam.service';
import { ExamResult, Exam } from '../../../models/models';

@Component({
    selector: 'app-view-results',
    templateUrl: './view-results.component.html',
    styleUrls: ['./view-results.component.scss']
})
export class ViewResultsComponent implements OnInit {
    examId: number | null = null;
    exam: Exam | null = null;
    results: ExamResult[] = [];
    loading = true;
    allExams: Exam[] = [];

    stats = {
        totalAttempts: 0,
        averageScore: 0,
        passRate: 0,
        highestScore: 0
    };

    constructor(
        private route: ActivatedRoute,
        private examService: ExamService
    ) { }

    ngOnInit(): void {
        this.examId = +this.route.snapshot.params['examId'];
        this.loadAllExams();
        if (this.examId) {
            this.loadResults();
        }
    }

    loadAllExams(): void {
        this.examService.getAllExams().subscribe(exams => {
            this.allExams = exams;
            if (this.examId) {
                this.exam = exams.find(e => e.id === this.examId) || null;
            }
        });
    }

    loadResults(): void {
        if (!this.examId) return;

        this.examService.getExamResults(this.examId).subscribe(
            results => {
                this.results = results;
                this.calculateStats();
                this.loading = false;
            },
            () => {
                this.loading = false;
            }
        );
    }

    calculateStats(): void {
        if (this.results.length === 0) return;

        this.stats.totalAttempts = this.results.length;

        const totalScore = this.results.reduce((sum, r) => sum + r.percentage, 0);
        this.stats.averageScore = Math.round(totalScore / this.results.length);

        const passed = this.results.filter(r => r.passed).length;
        this.stats.passRate = Math.round((passed / this.results.length) * 100);

        this.stats.highestScore = Math.max(...this.results.map(r => r.percentage));
    }

    onExamChange(event: any): void {
        const examId = event.target.value;
        if (examId) {
            this.examId = +examId;
            this.exam = this.allExams.find(e => e.id === this.examId) || null;
            this.loading = true;
            this.loadResults();
        }
    }
}
