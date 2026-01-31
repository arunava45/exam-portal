package com.examportal.service;

import com.examportal.dto.PaymentRequest;
import com.examportal.dto.PaymentSettingsRequest;
import com.examportal.entity.Payment;
import com.examportal.entity.PaymentSettings;
import com.examportal.entity.User;
import com.examportal.repository.PaymentRepository;
import com.examportal.repository.PaymentSettingsRepository;
import com.examportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private PaymentSettingsRepository settingsRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public Payment initiatePayment(PaymentRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        PaymentSettings settings = getPaymentSettings();

        if (!settings.isEnabled()) {
            throw new RuntimeException("Payment gateway is currently disabled");
        }

        double amount;
        int subscriptionDays;

        switch (request.getSubscriptionPlan().toUpperCase()) {
            case "MONTHLY":
                amount = settings.getMonthlyPrice();
                subscriptionDays = 30;
                break;
            case "YEARLY":
                amount = settings.getYearlyPrice();
                subscriptionDays = 365;
                break;
            default:
                throw new RuntimeException("Invalid subscription plan");
        }

        Payment payment = new Payment();
        payment.setUser(user);
        payment.setAmount(amount);
        payment.setSubscriptionPlan(request.getSubscriptionPlan().toUpperCase());
        payment.setSubscriptionDays(subscriptionDays);
        payment.setPaymentMethod(request.getPaymentMethod());
        payment.setTransactionId(UUID.randomUUID().toString());
        payment.setStatus(Payment.PaymentStatus.PENDING);

        return paymentRepository.save(payment);
    }

    @Transactional
    public Payment processPayment(String transactionId, boolean success) {
        Payment payment = paymentRepository.findByTransactionId(transactionId)
                .orElseThrow(() -> new RuntimeException("Payment not found"));

        if (success) {
            payment.setStatus(Payment.PaymentStatus.SUCCESS);
            payment.setCompletedAt(LocalDateTime.now());

            // Update user subscription
            User user = payment.getUser();
            user.setSubscribed(true);

            LocalDateTime newExpiry;
            if (user.getSubscriptionExpiry() != null && user.getSubscriptionExpiry().isAfter(LocalDateTime.now())) {
                newExpiry = user.getSubscriptionExpiry().plusDays(payment.getSubscriptionDays());
            } else {
                newExpiry = LocalDateTime.now().plusDays(payment.getSubscriptionDays());
            }
            user.setSubscriptionExpiry(newExpiry);
            userRepository.save(user);
        } else {
            payment.setStatus(Payment.PaymentStatus.FAILED);
        }

        return paymentRepository.save(payment);
    }

    // Mock payment simulation - in real app, this would integrate with actual gateway
    @Transactional
    public Payment simulateMockPayment(PaymentRequest request, String username) {
        Payment payment = initiatePayment(request, username);
        // Auto-succeed for mock purposes
        return processPayment(payment.getTransactionId(), true);
    }

    public List<Payment> getPaymentsByUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return paymentRepository.findByUserId(user.getId());
    }

    public PaymentSettings getPaymentSettings() {
        return settingsRepository.findFirstByOrderByIdDesc()
                .orElseGet(() -> {
                    PaymentSettings defaultSettings = new PaymentSettings();
                    return settingsRepository.save(defaultSettings);
                });
    }

    @Transactional
    public PaymentSettings updatePaymentSettings(PaymentSettingsRequest request, String username) {
        User admin = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        PaymentSettings settings = getPaymentSettings();

        if (request.getGatewayName() != null) settings.setGatewayName(request.getGatewayName());
        if (request.getApiKey() != null) settings.setApiKey(request.getApiKey());
        if (request.getSecretKey() != null) settings.setSecretKey(request.getSecretKey());
        settings.setEnabled(request.isEnabled());
        settings.setTestMode(request.isTestMode());
        if (request.getMonthlyPrice() != null) settings.setMonthlyPrice(request.getMonthlyPrice());
        if (request.getYearlyPrice() != null) settings.setYearlyPrice(request.getYearlyPrice());
        settings.setUpdatedBy(admin);

        return settingsRepository.save(settings);
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
}
