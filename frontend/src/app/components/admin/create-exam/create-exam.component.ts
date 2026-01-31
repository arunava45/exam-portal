import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ExamService } from '../../../services/exam/exam.service';

@Component({
    selector: 'app-create-exam',
    templateUrl: './create-exam.component.html',
    styleUrls: ['./create-exam.component.scss']
})
export class CreateExamComponent implements OnInit {
    examForm: FormGroup;
    isEditMode = false;
    examId: number | null = null;
    loading = false;
    saving = false;

    constructor(
        private fb: FormBuilder,
        private examService: ExamService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.examForm = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(3)]],
            description: [''],
            durationMinutes: [60, [Validators.required, Validators.min(5)]],
            totalMarks: [100, [Validators.required, Validators.min(1)]],
            negativeMarking: [0, [Validators.min(0)]],
            passingPercentage: [40, [Validators.required, Validators.min(1), Validators.max(100)]],
            isPremium: [false]
        });
    }

    ngOnInit(): void {
        this.examId = +this.route.snapshot.params['id'];
        if (this.examId) {
            this.isEditMode = true;
            this.loadExam();
        }
    }

    loadExam(): void {
        this.loading = true;
        this.examService.getExamById(this.examId!).subscribe(
            exam => {
                this.examForm.patchValue({
                    title: exam.title,
                    description: exam.description,
                    durationMinutes: exam.durationMinutes,
                    totalMarks: exam.totalMarks,
                    negativeMarking: exam.negativeMarking,
                    passingPercentage: exam.passingPercentage,
                    isPremium: exam.isPremium
                });
                this.loading = false;
            },
            () => {
                this.loading = false;
                this.router.navigate(['/admin/exams']);
            }
        );
    }

    onSubmit(): void {
        if (this.examForm.invalid) return;

        this.saving = true;
        const formData = this.examForm.value;

        if (this.isEditMode) {
            this.examService.updateExam(this.examId!, formData).subscribe(
                exam => {
                    this.router.navigate(['/admin/exams', exam.id, 'questions']);
                },
                () => {
                    this.saving = false;
                    alert('Failed to update exam');
                }
            );
        } else {
            this.examService.createExam(formData).subscribe(
                exam => {
                    this.router.navigate(['/admin/exams', exam.id, 'questions']);
                },
                () => {
                    this.saving = false;
                    alert('Failed to create exam');
                }
            );
        }
    }
}
