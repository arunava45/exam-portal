package com.examportal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "payment_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentSettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String gatewayName = "MOCK_GATEWAY";
    private String apiKey;
    private String secretKey;
    private boolean isEnabled = true;
    private boolean testMode = true;

    private Double monthlyPrice = 299.0;
    private Double yearlyPrice = 2499.0;

    private LocalDateTime updatedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "updated_by")
    private User updatedBy;

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
