import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExamService } from '../../../services/exam/exam.service';
import { Exam, Question } from '../../../models/models';

@Component({
    selector: 'app-take-exam',
    templateUrl: './take-exam.component.html',
    styleUrls: ['./take-exam.component.scss']
})
export class TakeExamComponent implements OnInit, OnDestroy {
    exam: Exam | null = null;
    questions: Question[] = [];
    currentQuestionIndex = 0;
    answers: { [key: number]: string } = {};
    loading = true;
    examStarted = false;
    submitting = false;

    // Timer
    timeRemaining = 0;
    timerInterval: any;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private examService: ExamService
    ) { }

    ngOnInit(): void {
        const examId = +this.route.snapshot.params['id'];
        this.loadExam(examId);
    }

    ngOnDestroy(): void {
        this.stopTimer();
    }

    loadExam(examId: number): void {
        this.examService.getExamForAttempt(examId).subscribe(
            exam => {
                this.exam = exam;
                this.questions = exam.questions || [];
                this.timeRemaining = exam.durationMinutes * 60;
                this.loading = false;
            },
            error => {
                this.loading = false;
                alert((error.error && error.error.message) || 'Failed to load exam');
                this.router.navigate(['/student/exams']);
            }
        );
    }

    startExam(): void {
        this.examStarted = true;
        this.startTimer();
    }

    startTimer(): void {
        this.timerInterval = setInterval(() => {
            if (this.timeRemaining > 0) {
                this.timeRemaining--;
            } else {
                this.submitExam();
            }
        }, 1000);
    }

    stopTimer(): void {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
    }

    get formattedTime(): string {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    get currentQuestion(): Question | null {
        return this.questions[this.currentQuestionIndex] || null;
    }

    get progress(): number {
        return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
    }

    get answeredCount(): number {
        return Object.keys(this.answers).length;
    }

    selectAnswer(option: string): void {
        if (this.currentQuestion) {
            this.answers[this.currentQuestion.id] = option;
        }
    }

    isSelected(option: string): boolean {
        return this.currentQuestion ? this.answers[this.currentQuestion.id] === option : false;
    }

    goToQuestion(index: number): void {
        if (index >= 0 && index < this.questions.length) {
            this.currentQuestionIndex = index;
        }
    }

    previousQuestion(): void {
        this.goToQuestion(this.currentQuestionIndex - 1);
    }

    nextQuestion(): void {
        this.goToQuestion(this.currentQuestionIndex + 1);
    }

    isQuestionAnswered(questionId: number): boolean {
        return !!this.answers[questionId];
    }

    submitExam(): void {
        if (this.submitting) return;

        const confirmed = confirm('Are you sure you want to submit your exam?');
        if (!confirmed) return;

        this.stopTimer();
        this.submitting = true;

        const timeTaken = ((this.exam && this.exam.durationMinutes) || 0) * 60 - this.timeRemaining;

        this.examService.submitExam({
            examId: this.exam!.id,
            answers: this.answers,
            timeTakenSeconds: timeTaken
        }).subscribe(
            result => {
                this.router.navigate(['/student/result', result.id]);
            },
            error => {
                this.submitting = false;
                alert('Failed to submit exam. Please try again.');
            }
        );
    }
}
