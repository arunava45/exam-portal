import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExamService } from '../../../services/exam/exam.service';
import { Exam } from '../../../models/models';

@Component({
    selector: 'app-upload-questions',
    templateUrl: './upload-questions.component.html',
    styleUrls: ['./upload-questions.component.scss']
})
export class UploadQuestionsComponent implements OnInit {
    examId: number = 0;
    exam: Exam | null = null;
    loading = true;
    uploading = false;
    selectedFile: File | null = null;
    success = '';
    error = '';

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private examService: ExamService
    ) { }

    ngOnInit(): void {
        this.examId = +this.route.snapshot.params['id'];
        this.loadExam();
    }

    loadExam(): void {
        this.examService.getExamById(this.examId).subscribe(
            exam => {
                this.exam = exam;
                this.loading = false;
            },
            () => {
                this.loading = false;
                this.router.navigate(['/admin/exams']);
            }
        );
    }

    onFileSelected(event: any): void {
        const file = event.target.files[0];
        if (file && (file.type === 'text/csv' || file.name.endsWith('.csv'))) {
            this.selectedFile = file;
            this.error = '';
        } else {
            this.error = 'Please select a valid CSV file';
            this.selectedFile = null;
        }
    }

    uploadFile(): void {
        if (!this.selectedFile) return;

        this.uploading = true;
        this.error = '';
        this.success = '';

        this.examService.uploadQuestions(this.examId, this.selectedFile).subscribe(
            exam => {
                this.exam = exam;
                this.uploading = false;
                this.success = `Successfully uploaded ${exam.questionCount} questions!`;
                this.selectedFile = null;
            },
            error => {
                this.uploading = false;
                this.error = (error.error && error.error.message) || 'Failed to upload questions. Please check your CSV format.';
            }
        );
    }

    onDragOver(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
    }

    onDrop(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
        const files = event.dataTransfer && event.dataTransfer.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
                this.selectedFile = file;
                this.error = '';
            } else {
                this.error = 'Please drop a valid CSV file';
            }
        }
    }
}
