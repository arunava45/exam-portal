import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExamService } from '../../../services/exam/exam.service';
import { ExamResult } from '../../../models/models';

@Component({
    selector: 'app-exam-result',
    templateUrl: './exam-result.component.html',
    styleUrls: ['./exam-result.component.scss']
})
export class ExamResultComponent implements OnInit {
    result: ExamResult | null = null;
    loading = true;
    showDetails = false;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private examService: ExamService
    ) { }

    ngOnInit(): void {
        const resultId = +this.route.snapshot.params['id'];
        this.loadResult(resultId);
    }

    loadResult(resultId: number): void {
        this.examService.getResultById(resultId).subscribe(
            result => {
                this.result = result;
                this.loading = false;
            },
            () => {
                this.loading = false;
                this.router.navigate(['/student/my-results']);
            }
        );
    }

    toggleDetails(): void {
        this.showDetails = !this.showDetails;
    }

    formatTime(seconds: number): string {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}m ${secs}s`;
    }

    getDetailKeys(): number[] {
        return (this.result && this.result.answerDetails) ? Object.keys(this.result.answerDetails).map(k => +k) : [];
    }

    getAnswerDetail(key: number) {
        return (this.result && this.result.answerDetails) ? this.result.answerDetails[key] : null;
    }
}
