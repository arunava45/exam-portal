package com.examportal.controller;

import com.examportal.dto.ResultResponse;
import com.examportal.service.ExamService;
import com.examportal.service.ResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teacher")
@PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
public class TeacherController {

    @Autowired
    private ExamService examService;

    @Autowired
    private ResultService resultService;

    @GetMapping("/exams/{examId}/results")
    public ResponseEntity<List<ResultResponse>> getExamResults(@PathVariable Long examId) {
        List<ResultResponse> results = resultService.getResultsByExam(examId);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/results/{resultId}")
    public ResponseEntity<ResultResponse> getResultDetails(
            @PathVariable Long resultId,
            @org.springframework.security.core.annotation.AuthenticationPrincipal
            org.springframework.security.core.userdetails.UserDetails userDetails) {
        ResultResponse result = resultService.getResultById(resultId, userDetails.getUsername());
        return ResponseEntity.ok(result);
    }
}
