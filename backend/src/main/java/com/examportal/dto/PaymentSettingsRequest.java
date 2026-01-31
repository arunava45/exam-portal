package com.examportal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentSettingsRequest {
    private String gatewayName;
    private String apiKey;
    private String secretKey;
    private boolean isEnabled;
    private boolean testMode;
    private Double monthlyPrice;
    private Double yearlyPrice;
}
