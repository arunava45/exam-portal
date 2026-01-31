package com.examportal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExamRequest {
    private String title;
    private String description;
    private Integer durationMinutes;
    private Integer totalMarks;
    private Double negativeMarking;
    private Integer passingPercentage;
    private boolean isPremium;
}
