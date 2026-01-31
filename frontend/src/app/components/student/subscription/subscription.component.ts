import { Component, OnInit } from '@angular/core';
import { PaymentService } from '../../../services/payment/payment.service';
import { AuthService } from '../../../services/auth/auth.service';

@Component({
    selector: 'app-subscription',
    templateUrl: './subscription.component.html',
    styleUrls: ['./subscription.component.scss']
})
export class SubscriptionComponent implements OnInit {
    plans: any = {};
    selectedPlan = 'yearly';
    paymentMethod = 'CARD';
    loading = true;
    processing = false;
    isSubscribed = false;
    success = '';
    error = '';

    constructor(
        private paymentService: PaymentService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        const user = this.authService.getCurrentUser();
        this.isSubscribed = (user && user.isSubscribed) || false;
        this.loadPlans();
    }

    loadPlans(): void {
        this.paymentService.getSubscriptionPlans().subscribe(
            plans => {
                this.plans = plans;
                this.loading = false;
            },
            () => {
                this.loading = false;
            }
        );
    }

    selectPlan(plan: string): void {
        this.selectedPlan = plan;
    }

    subscribe(): void {
        this.processing = true;
        this.error = '';
        this.success = '';

        this.paymentService.subscribe(this.selectedPlan.toUpperCase(), this.paymentMethod).subscribe(
            (response: any) => {
                this.processing = false;
                if (response.success) {
                    this.success = 'Subscription activated successfully!';
                    this.isSubscribed = true;
                    this.authService.updateSubscriptionStatus(true);
                }
            },
            error => {
                this.processing = false;
                this.error = (error.error && error.error.message) || 'Payment failed. Please try again.';
            }
        );
    }
}
