package com.examportal.controller;

import com.examportal.dto.*;
import com.examportal.entity.Payment;
import com.examportal.entity.PaymentSettings;
import com.examportal.entity.User;
import com.examportal.service.AuthService;
import com.examportal.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private AuthService authService;

    @GetMapping("/plans")
    public ResponseEntity<Map<String, Object>> getSubscriptionPlans() {
        PaymentSettings settings = paymentService.getPaymentSettings();

        Map<String, Object> plans = new HashMap<>();
        plans.put("monthly", Map.of(
                "name", "Monthly",
                "price", settings.getMonthlyPrice(),
                "duration", "30 days"
        ));
        plans.put("yearly", Map.of(
                "name", "Yearly",
                "price", settings.getYearlyPrice(),
                "duration", "365 days",
                "discount", "Save " + Math.round((1 - (settings.getYearlyPrice() / (settings.getMonthlyPrice() * 12))) * 100) + "%"
        ));
        plans.put("enabled", settings.isEnabled());

        return ResponseEntity.ok(plans);
    }

    @PostMapping("/subscribe")
    public ResponseEntity<?> subscribe(
            @RequestBody PaymentRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            // For mock purposes, we simulate an instant successful payment
            Payment payment = paymentService.simulateMockPayment(request, userDetails.getUsername());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Subscription activated successfully!");
            response.put("transactionId", payment.getTransactionId());
            response.put("plan", payment.getSubscriptionPlan());
            response.put("validUntil", payment.getUser().getSubscriptionExpiry());

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/history")
    public ResponseEntity<List<Payment>> getPaymentHistory(@AuthenticationPrincipal UserDetails userDetails) {
        List<Payment> payments = paymentService.getPaymentsByUser(userDetails.getUsername());
        return ResponseEntity.ok(payments);
    }

    @GetMapping("/subscription-status")
    public ResponseEntity<Map<String, Object>> getSubscriptionStatus(@AuthenticationPrincipal UserDetails userDetails) {
        User user = authService.getCurrentUser(userDetails.getUsername());

        Map<String, Object> status = new HashMap<>();
        status.put("isSubscribed", user.isSubscribed());
        status.put("expiryDate", user.getSubscriptionExpiry());

        return ResponseEntity.ok(status);
    }
}
