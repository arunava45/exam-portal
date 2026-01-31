import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Exam, ExamSubmission, ExamResult } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class ExamService {
    private apiUrl = `${environment.apiUrl}/exams`;
    private adminApiUrl = `${environment.apiUrl}/admin/exams`;

    constructor(private http: HttpClient) { }

    // Student endpoints
    getAvailableExams(): Observable<Exam[]> {
        return this.http.get<Exam[]>(this.apiUrl);
    }

    getExamById(examId: number): Observable<Exam> {
        return this.http.get<Exam>(`${this.apiUrl}/${examId}`);
    }

    getExamForAttempt(examId: number): Observable<Exam> {
        return this.http.get<Exam>(`${this.apiUrl}/${examId}/attempt`);
    }

    submitExam(submission: ExamSubmission): Observable<ExamResult> {
        return this.http.post<ExamResult>(`${this.apiUrl}/submit`, submission);
    }

    getMyResults(): Observable<ExamResult[]> {
        return this.http.get<ExamResult[]>(`${this.apiUrl}/results`);
    }

    getResultById(resultId: number): Observable<ExamResult> {
        return this.http.get<ExamResult>(`${this.apiUrl}/results/${resultId}`);
    }

    // Admin endpoints
    getAllExams(): Observable<Exam[]> {
        return this.http.get<Exam[]>(this.adminApiUrl);
    }

    createExam(exam: Partial<Exam>): Observable<Exam> {
        return this.http.post<Exam>(this.adminApiUrl, exam);
    }

    updateExam(examId: number, exam: Partial<Exam>): Observable<Exam> {
        return this.http.put<Exam>(`${this.adminApiUrl}/${examId}`, exam);
    }

    deleteExam(examId: number): Observable<any> {
        return this.http.delete(`${this.adminApiUrl}/${examId}`);
    }

    uploadQuestions(examId: number, file: File): Observable<Exam> {
        const formData = new FormData();
        formData.append('file', file);
        return this.http.post<Exam>(`${this.adminApiUrl}/${examId}/upload-questions`, formData);
    }

    getExamResults(examId: number): Observable<ExamResult[]> {
        return this.http.get<ExamResult[]>(`${this.adminApiUrl}/${examId}/results`);
    }
}
