import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiUrl = `${environment.apiUrl}/admin`;

    constructor(private http: HttpClient) { }

    getAllUsers(): Observable<User[]> {
        return this.http.get<User[]>(`${this.apiUrl}/users`);
    }

    getStudents(): Observable<User[]> {
        return this.http.get<User[]>(`${this.apiUrl}/users/students`);
    }

    getTeachers(): Observable<User[]> {
        return this.http.get<User[]>(`${this.apiUrl}/users/teachers`);
    }
}
