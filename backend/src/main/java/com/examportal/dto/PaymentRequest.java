package com.examportal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentRequest {
    private String subscriptionPlan; // MONTHLY, YEARLY
    private String paymentMethod; // CARD, UPI, NETBANKING
}
