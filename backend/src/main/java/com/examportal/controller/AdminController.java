package com.examportal.controller;

import com.examportal.dto.*;
import com.examportal.entity.Payment;
import com.examportal.entity.PaymentSettings;
import com.examportal.entity.User;
import com.examportal.repository.UserRepository;
import com.examportal.service.ExamService;
import com.examportal.service.PaymentService;
import com.examportal.service.ResultService;
import com.opencsv.exceptions.CsvException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private ExamService examService;

    @Autowired
    private ResultService resultService;

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private UserRepository userRepository;

    // ========== EXAM MANAGEMENT ==========

    @PostMapping("/exams")
    public ResponseEntity<ExamResponse> createExam(
            @RequestBody ExamRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        ExamResponse exam = examService.createExam(request, userDetails.getUsername());
        return ResponseEntity.ok(exam);
    }

    @PutMapping("/exams/{examId}")
    public ResponseEntity<ExamResponse> updateExam(
            @PathVariable Long examId,
            @RequestBody ExamRequest request) {
        ExamResponse exam = examService.updateExam(examId, request);
        return ResponseEntity.ok(exam);
    }

    @DeleteMapping("/exams/{examId}")
    public ResponseEntity<ApiResponse> deleteExam(@PathVariable Long examId) {
        examService.deleteExam(examId);
        return ResponseEntity.ok(ApiResponse.success("Exam deleted successfully"));
    }

    @PostMapping("/exams/{examId}/upload-questions")
    public ResponseEntity<?> uploadQuestions(
            @PathVariable Long examId,
            @RequestParam("file") MultipartFile file) {
        try {
            ExamResponse exam = examService.uploadQuestionsFromCsv(examId, file);
            return ResponseEntity.ok(exam);
        } catch (IOException | CsvException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Failed to parse CSV: " + e.getMessage()));
        }
    }

    @GetMapping("/exams")
    public ResponseEntity<List<ExamResponse>> getAllExams() {
        return ResponseEntity.ok(examService.getAllExams());
    }

    // ========== RESULTS MANAGEMENT ==========

    @GetMapping("/exams/{examId}/results")
    public ResponseEntity<List<ResultResponse>> getExamResults(@PathVariable Long examId) {
        List<ResultResponse> results = resultService.getResultsByExam(examId);
        return ResponseEntity.ok(results);
    }

    // ========== PAYMENT SETTINGS ==========

    @GetMapping("/payment-settings")
    public ResponseEntity<PaymentSettings> getPaymentSettings() {
        return ResponseEntity.ok(paymentService.getPaymentSettings());
    }

    @PutMapping("/payment-settings")
    public ResponseEntity<PaymentSettings> updatePaymentSettings(
            @RequestBody PaymentSettingsRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        PaymentSettings settings = paymentService.updatePaymentSettings(request, userDetails.getUsername());
        return ResponseEntity.ok(settings);
    }

    @GetMapping("/payments")
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    // ========== USER MANAGEMENT ==========

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @GetMapping("/users/students")
    public ResponseEntity<List<User>> getStudents() {
        return ResponseEntity.ok(userRepository.findByRole(User.Role.STUDENT));
    }

    @GetMapping("/users/teachers")
    public ResponseEntity<List<User>> getTeachers() {
        return ResponseEntity.ok(userRepository.findByRole(User.Role.TEACHER));
    }
}
