import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PaymentSettings } from '../../models/models';

@Injectable({
    providedIn: 'root'
})
export class PaymentService {
    private apiUrl = `${environment.apiUrl}/payment`;
    private adminApiUrl = `${environment.apiUrl}/admin`;

    constructor(private http: HttpClient) { }

    getSubscriptionPlans(): Observable<any> {
        return this.http.get(`${this.apiUrl}/plans`);
    }

    subscribe(plan: string, paymentMethod: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/subscribe`, {
            subscriptionPlan: plan,
            paymentMethod: paymentMethod
        });
    }

    getPaymentHistory(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/history`);
    }

    getSubscriptionStatus(): Observable<any> {
        return this.http.get(`${this.apiUrl}/subscription-status`);
    }

    // Admin endpoints
    getPaymentSettings(): Observable<PaymentSettings> {
        return this.http.get<PaymentSettings>(`${this.adminApiUrl}/payment-settings`);
    }

    updatePaymentSettings(settings: PaymentSettings): Observable<PaymentSettings> {
        return this.http.put<PaymentSettings>(`${this.adminApiUrl}/payment-settings`, settings);
    }

    getAllPayments(): Observable<any[]> {
        return this.http.get<any[]>(`${this.adminApiUrl}/payments`);
    }
}
