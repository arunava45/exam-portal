import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaymentService } from '../../../services/payment/payment.service';
import { PaymentSettings } from '../../../models/models';

@Component({
    selector: 'app-payment-settings',
    templateUrl: './payment-settings.component.html',
    styleUrls: ['./payment-settings.component.scss']
})
export class PaymentSettingsComponent implements OnInit {
    settingsForm: FormGroup;
    loading = true;
    saving = false;
    success = '';
    error = '';

    constructor(
        private fb: FormBuilder,
        private paymentService: PaymentService
    ) {
        this.settingsForm = this.fb.group({
            gatewayName: ['RAZORPAY', Validators.required],
            apiKey: [''],
            secretKey: [''],
            isEnabled: [true],
            testMode: [true],
            monthlyPrice: [99, [Validators.required, Validators.min(1)]],
            yearlyPrice: [999, [Validators.required, Validators.min(1)]]
        });
    }

    ngOnInit(): void {
        this.loadSettings();
    }

    loadSettings(): void {
        this.paymentService.getPaymentSettings().subscribe(
            settings => {
                if (settings) {
                    this.settingsForm.patchValue(settings);
                }
                this.loading = false;
            },
            () => {
                this.loading = false;
            }
        );
    }

    onSubmit(): void {
        if (this.settingsForm.invalid) return;

        this.saving = true;
        this.error = '';
        this.success = '';

        this.paymentService.updatePaymentSettings(this.settingsForm.value).subscribe(
            () => {
                this.saving = false;
                this.success = 'Payment settings updated successfully!';
            },
            error => {
                this.saving = false;
                this.error = (error.error && error.error.message) || 'Failed to update settings';
            }
        );
    }
}
