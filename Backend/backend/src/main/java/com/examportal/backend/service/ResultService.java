package com.examportal.backend.service;

import com.examportal.backend.dto.SubmitExamRequest;
import com.examportal.backend.model.*;
import com.examportal.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class ResultService {

    @Autowired private ResultRepository resultRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private ExamRepository examRepository;
    @Autowired private QuestionRepository questionRepository;

    public Result submitExam(SubmitExamRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Exam exam = examRepository.findById(request.getExamId())
                .orElseThrow(() -> new RuntimeException("Exam not found!"));

        // Get all questions for this exam
        List<Question> questions = questionRepository
                .findByExamId(request.getExamId());

        // Calculate score by comparing answers
        int score = 0;
        Map<Long, String> answers = request.getAnswers();
        for (Question q : questions) {
            String submitted = answers.get(q.getId());
            if (submitted != null &&
                submitted.equalsIgnoreCase(q.getCorrectAnswer())) {
                score++;
            }
        }

        // Save the result
        Result result = new Result();
        result.setUser(user);
        result.setExam(exam);
        result.setScore(score);
        result.setTotalQuestions(questions.size());
        result.setTakenAt(LocalDateTime.now());

        return resultRepository.save(result);
    }

    public List<Result> getResultsByUser(Long userId) {
        return resultRepository.findByUserId(userId);
    }

    public List<Result> getResultsByExam(Long examId) {
        return resultRepository.findByExamId(examId);
    }
}