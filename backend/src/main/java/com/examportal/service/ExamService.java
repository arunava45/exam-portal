package com.examportal.service;

import com.examportal.dto.ExamRequest;
import com.examportal.dto.ExamResponse;
import com.examportal.dto.QuestionResponse;
import com.examportal.entity.Exam;
import com.examportal.entity.Question;
import com.examportal.entity.User;
import com.examportal.repository.ExamRepository;
import com.examportal.repository.QuestionRepository;
import com.examportal.repository.UserRepository;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExamService {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private UserRepository userRepository;

    public List<ExamResponse> getAllExams() {
        return examRepository.findByIsActiveTrue().stream()
                .map(this::mapToExamResponse)
                .collect(Collectors.toList());
    }

    public List<ExamResponse> getAvailableExamsForStudent(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Exam> exams;
        if (user.isSubscribed()) {
            exams = examRepository.findByIsActiveTrue();
        } else {
            exams = examRepository.findByIsPremiumFalse();
        }

        return exams.stream()
                .map(this::mapToExamResponse)
                .collect(Collectors.toList());
    }

    public ExamResponse getExamById(Long examId) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        return mapToExamResponseWithQuestions(exam);
    }

    public ExamResponse getExamForAttempt(Long examId, String username) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (exam.isPremium() && !user.isSubscribed()) {
            throw new RuntimeException("This is a premium exam. Please subscribe to access.");
        }

        return mapToExamResponseWithQuestions(exam);
    }

    @Transactional
    public ExamResponse createExam(ExamRequest request, String username) {
        User admin = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Exam exam = new Exam();
        exam.setTitle(request.getTitle());
        exam.setDescription(request.getDescription());
        exam.setDurationMinutes(request.getDurationMinutes() != null ? request.getDurationMinutes() : 60);
        exam.setTotalMarks(request.getTotalMarks() != null ? request.getTotalMarks() : 100);
        exam.setNegativeMarking(request.getNegativeMarking() != null ? request.getNegativeMarking() : 0.0);
        exam.setPassingPercentage(request.getPassingPercentage() != null ? request.getPassingPercentage() : 40);
        exam.setPremium(request.isPremium());
        exam.setCreatedBy(admin);

        Exam savedExam = examRepository.save(exam);
        return mapToExamResponse(savedExam);
    }

    @Transactional
    public ExamResponse updateExam(Long examId, ExamRequest request) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));

        if (request.getTitle() != null) exam.setTitle(request.getTitle());
        if (request.getDescription() != null) exam.setDescription(request.getDescription());
        if (request.getDurationMinutes() != null) exam.setDurationMinutes(request.getDurationMinutes());
        if (request.getTotalMarks() != null) exam.setTotalMarks(request.getTotalMarks());
        if (request.getNegativeMarking() != null) exam.setNegativeMarking(request.getNegativeMarking());
        if (request.getPassingPercentage() != null) exam.setPassingPercentage(request.getPassingPercentage());
        exam.setPremium(request.isPremium());

        Exam updatedExam = examRepository.save(exam);
        return mapToExamResponse(updatedExam);
    }

    @Transactional
    public void deleteExam(Long examId) {
        if (!examRepository.existsById(examId)) {
            throw new RuntimeException("Exam not found");
        }
        examRepository.deleteById(examId);
    }

    @Transactional
    public ExamResponse uploadQuestionsFromCsv(Long examId, MultipartFile file) throws IOException, CsvException {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));

        // Delete existing questions
        questionRepository.deleteByExamId(examId);
        exam.getQuestions().clear();

        List<Question> questions = parseQuestionsFromCsv(file, exam);
        exam.getQuestions().addAll(questions);

        Exam savedExam = examRepository.save(exam);
        return mapToExamResponseWithQuestions(savedExam);
    }

    private List<Question> parseQuestionsFromCsv(MultipartFile file, Exam exam) throws IOException, CsvException {
        List<Question> questions = new ArrayList<>();

        try (CSVReader reader = new CSVReader(new InputStreamReader(file.getInputStream()))) {
            List<String[]> rows = reader.readAll();

            // Skip header row
            for (int i = 1; i < rows.size(); i++) {
                String[] row = rows.get(i);
                if (row.length >= 6) {
                    Question question = new Question();
                    question.setQuestionText(row[0].trim());
                    question.setOptionA(row[1].trim());
                    question.setOptionB(row[2].trim());
                    question.setOptionC(row[3].trim());
                    question.setOptionD(row[4].trim());
                    question.setCorrectAnswer(row[5].trim().toUpperCase());
                    question.setMarks(row.length > 6 && !row[6].isEmpty() ? Integer.parseInt(row[6].trim()) : 1);
                    question.setExplanation(row.length > 7 ? row[7].trim() : null);
                    question.setQuestionOrder(i);
                    question.setExam(exam);
                    questions.add(question);
                }
            }
        }

        return questions;
    }

    private ExamResponse mapToExamResponse(Exam exam) {
        ExamResponse response = new ExamResponse();
        response.setId(exam.getId());
        response.setTitle(exam.getTitle());
        response.setDescription(exam.getDescription());
        response.setDurationMinutes(exam.getDurationMinutes());
        response.setTotalMarks(exam.getTotalMarks());
        response.setNegativeMarking(exam.getNegativeMarking());
        response.setPassingPercentage(exam.getPassingPercentage());
        response.setActive(exam.isActive());
        response.setPremium(exam.isPremium());
        response.setQuestionCount(exam.getQuestions().size());
        return response;
    }

    private ExamResponse mapToExamResponseWithQuestions(Exam exam) {
        ExamResponse response = mapToExamResponse(exam);
        List<QuestionResponse> questionResponses = exam.getQuestions().stream()
                .map(q -> {
                    QuestionResponse qr = new QuestionResponse();
                    qr.setId(q.getId());
                    qr.setQuestionText(q.getQuestionText());
                    qr.setOptionA(q.getOptionA());
                    qr.setOptionB(q.getOptionB());
                    qr.setOptionC(q.getOptionC());
                    qr.setOptionD(q.getOptionD());
                    qr.setMarks(q.getMarks());
                    qr.setQuestionOrder(q.getQuestionOrder());
                    return qr;
                })
                .collect(Collectors.toList());
        response.setQuestions(questionResponses);
        return response;
    }
}
