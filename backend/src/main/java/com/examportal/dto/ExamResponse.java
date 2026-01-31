package com.examportal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExamResponse {
    private Long id;
    private String title;
    private String description;
    private Integer durationMinutes;
    private Integer totalMarks;
    private Double negativeMarking;
    private Integer passingPercentage;
    private boolean isActive;
    private boolean isPremium;
    private int questionCount;
    private List<QuestionResponse> questions;
}
