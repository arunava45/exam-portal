import { Component, OnInit } from '@angular/core';
import { ExamService } from '../../../services/exam/exam.service';
import { AuthService } from '../../../services/auth/auth.service';
import { Exam } from '../../../models/models';

@Component({
    selector: 'app-exam-list',
    templateUrl: './exam-list.component.html',
    styleUrls: ['./exam-list.component.scss']
})
export class ExamListComponent implements OnInit {
    exams: Exam[] = [];
    filteredExams: Exam[] = [];
    loading = true;
    isSubscribed = false;
    searchTerm = '';
    filterType: 'all' | 'free' | 'premium' = 'all';

    constructor(
        private examService: ExamService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        const user = this.authService.getCurrentUser();
        this.isSubscribed = (user && user.isSubscribed) || false;
        this.loadExams();
    }

    loadExams(): void {
        this.examService.getAvailableExams().subscribe(
            exams => {
                this.exams = exams;
                this.applyFilters();
                this.loading = false;
            },
            () => {
                this.loading = false;
            }
        );
    }

    applyFilters(): void {
        let filtered = [...this.exams];

        // Search filter
        if (this.searchTerm) {
            const term = this.searchTerm.toLowerCase();
            filtered = filtered.filter(exam =>
                exam.title.toLowerCase().includes(term) ||
                (exam.description && exam.description.toLowerCase().includes(term))
            );
        }

        // Type filter
        if (this.filterType === 'free') {
            filtered = filtered.filter(exam => !exam.isPremium);
        } else if (this.filterType === 'premium') {
            filtered = filtered.filter(exam => exam.isPremium);
        }

        this.filteredExams = filtered;
    }

    onSearch(): void {
        this.applyFilters();
    }

    setFilter(type: 'all' | 'free' | 'premium'): void {
        this.filterType = type;
        this.applyFilters();
    }

    canAccessExam(exam: Exam): boolean {
        return !exam.isPremium || this.isSubscribed;
    }
}
