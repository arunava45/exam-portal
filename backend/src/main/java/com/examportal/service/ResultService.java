package com.examportal.service;

import com.examportal.dto.ExamSubmission;
import com.examportal.dto.ResultResponse;
import com.examportal.entity.Exam;
import com.examportal.entity.ExamResult;
import com.examportal.entity.Question;
import com.examportal.entity.User;
import com.examportal.repository.ExamRepository;
import com.examportal.repository.ExamResultRepository;
import com.examportal.repository.QuestionRepository;
import com.examportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ResultService {

    @Autowired
    private ExamResultRepository resultRepository;

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public ResultResponse submitExam(ExamSubmission submission, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Exam exam = examRepository.findById(submission.getExamId())
                .orElseThrow(() -> new RuntimeException("Exam not found"));

        List<Question> questions = questionRepository.findByExamIdOrderByQuestionOrder(exam.getId());

        ExamResult result = new ExamResult();
        result.setUser(user);
        result.setExam(exam);
        result.setUserAnswers(submission.getAnswers());
        result.setTimeTakenSeconds(submission.getTimeTakenSeconds());
        result.setSubmittedAt(LocalDateTime.now());

        int correct = 0;
        int wrong = 0;
        int unanswered = 0;
        double obtainedMarks = 0;

        Map<Long, ResultResponse.AnswerDetail> answerDetails = new HashMap<>();

        for (Question question : questions) {
            String selectedAnswer = submission.getAnswers().get(question.getId());
            String correctAnswer = question.getCorrectAnswer();

            ResultResponse.AnswerDetail detail = new ResultResponse.AnswerDetail();
            detail.setQuestionText(question.getQuestionText());
            detail.setSelectedAnswer(selectedAnswer);
            detail.setCorrectAnswer(correctAnswer);
            detail.setExplanation(question.getExplanation());

            if (selectedAnswer == null || selectedAnswer.isEmpty()) {
                unanswered++;
                detail.setCorrect(false);
            } else if (selectedAnswer.equalsIgnoreCase(correctAnswer)) {
                correct++;
                obtainedMarks += question.getMarks();
                detail.setCorrect(true);
            } else {
                wrong++;
                obtainedMarks -= exam.getNegativeMarking();
                detail.setCorrect(false);
            }

            answerDetails.put(question.getId(), detail);
        }

        double percentage = (obtainedMarks / exam.getTotalMarks()) * 100;
        percentage = Math.max(0, percentage); // Ensure non-negative
        boolean passed = percentage >= exam.getPassingPercentage();

        result.setCorrectAnswers(correct);
        result.setWrongAnswers(wrong);
        result.setUnanswered(unanswered);
        result.setObtainedMarks(obtainedMarks);
        result.setPercentage(percentage);
        result.setPassed(passed);

        ExamResult savedResult = resultRepository.save(result);

        return mapToResultResponse(savedResult, exam, answerDetails);
    }

    public List<ResultResponse> getResultsByUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return resultRepository.findByUserId(user.getId()).stream()
                .map(result -> {
                    Exam exam = result.getExam();
                    return mapToResultResponse(result, exam, null);
                })
                .collect(Collectors.toList());
    }

    public ResultResponse getResultById(Long resultId, String username) {
        ExamResult result = resultRepository.findById(resultId)
                .orElseThrow(() -> new RuntimeException("Result not found"));

        // Verify the result belongs to the user or user is admin/teacher
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!result.getUser().getId().equals(user.getId()) &&
                user.getRole() != User.Role.ADMIN &&
                user.getRole() != User.Role.TEACHER) {
            throw new RuntimeException("Access denied");
        }

        return buildDetailedResult(result);
    }

    public List<ResultResponse> getResultsByExam(Long examId) {
        return resultRepository.findByExamIdOrderByPercentageDesc(examId).stream()
                .map(result -> mapToResultResponse(result, result.getExam(), null))
                .collect(Collectors.toList());
    }

    private ResultResponse buildDetailedResult(ExamResult result) {
        List<Question> questions = questionRepository.findByExamIdOrderByQuestionOrder(result.getExam().getId());
        Map<Long, ResultResponse.AnswerDetail> answerDetails = new HashMap<>();

        for (Question question : questions) {
            String selectedAnswer = result.getUserAnswers().get(question.getId());
            ResultResponse.AnswerDetail detail = new ResultResponse.AnswerDetail();
            detail.setQuestionText(question.getQuestionText());
            detail.setSelectedAnswer(selectedAnswer);
            detail.setCorrectAnswer(question.getCorrectAnswer());
            detail.setExplanation(question.getExplanation());
            detail.setCorrect(selectedAnswer != null && selectedAnswer.equalsIgnoreCase(question.getCorrectAnswer()));
            answerDetails.put(question.getId(), detail);
        }

        return mapToResultResponse(result, result.getExam(), answerDetails);
    }

    private ResultResponse mapToResultResponse(ExamResult result, Exam exam, Map<Long, ResultResponse.AnswerDetail> answerDetails) {
        ResultResponse response = new ResultResponse();
        response.setId(result.getId());
        response.setExamId(exam.getId());
        response.setExamTitle(exam.getTitle());
        response.setTotalQuestions(exam.getQuestions().size());
        response.setCorrectAnswers(result.getCorrectAnswers());
        response.setWrongAnswers(result.getWrongAnswers());
        response.setUnanswered(result.getUnanswered());
        response.setObtainedMarks(result.getObtainedMarks());
        response.setTotalMarks(exam.getTotalMarks().doubleValue());
        response.setPercentage(result.getPercentage());
        response.setPassed(result.isPassed());
        response.setTimeTakenSeconds(result.getTimeTakenSeconds());
        response.setAnswerDetails(answerDetails);
        return response;
    }
}
