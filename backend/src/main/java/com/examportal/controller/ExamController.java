package com.examportal.controller;

import com.examportal.dto.*;
import com.examportal.service.ExamService;
import com.examportal.service.ResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exams")
public class ExamController {

    @Autowired
    private ExamService examService;

    @Autowired
    private ResultService resultService;

    @GetMapping
    public ResponseEntity<List<ExamResponse>> getAllExams(@AuthenticationPrincipal UserDetails userDetails) {
        List<ExamResponse> exams = examService.getAvailableExamsForStudent(userDetails.getUsername());
        return ResponseEntity.ok(exams);
    }

    @GetMapping("/{examId}")
    public ResponseEntity<ExamResponse> getExamById(@PathVariable Long examId) {
        ExamResponse exam = examService.getExamById(examId);
        return ResponseEntity.ok(exam);
    }

    @GetMapping("/{examId}/attempt")
    public ResponseEntity<ExamResponse> getExamForAttempt(
            @PathVariable Long examId,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            ExamResponse exam = examService.getExamForAttempt(examId, userDetails.getUsername());
            return ResponseEntity.ok(exam);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/submit")
    public ResponseEntity<ResultResponse> submitExam(
            @RequestBody ExamSubmission submission,
            @AuthenticationPrincipal UserDetails userDetails) {
        ResultResponse result = resultService.submitExam(submission, userDetails.getUsername());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/results")
    public ResponseEntity<List<ResultResponse>> getMyResults(@AuthenticationPrincipal UserDetails userDetails) {
        List<ResultResponse> results = resultService.getResultsByUser(userDetails.getUsername());
        return ResponseEntity.ok(results);
    }

    @GetMapping("/results/{resultId}")
    public ResponseEntity<ResultResponse> getResultById(
            @PathVariable Long resultId,
            @AuthenticationPrincipal UserDetails userDetails) {
        ResultResponse result = resultService.getResultById(resultId, userDetails.getUsername());
        return ResponseEntity.ok(result);
    }
}
