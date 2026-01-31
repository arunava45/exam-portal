package com.examportal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExamSubmission {
    private Long examId;
    private Map<Long, String> answers; // questionId -> selected answer (A, B, C, D)
    private Integer timeTakenSeconds;
}
