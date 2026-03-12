package com.examportal.backend.service;

import com.examportal.backend.dto.QuestionRequest;
import com.examportal.backend.model.Exam;
import com.examportal.backend.model.Question;
import com.examportal.backend.repository.ExamRepository;
import com.examportal.backend.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class QuestionService {

    @Autowired private QuestionRepository questionRepository;
    @Autowired private ExamRepository examRepository;

    public Question addQuestion(QuestionRequest request) {
        Exam exam = examRepository.findById(request.getExamId())
                .orElseThrow(() -> new RuntimeException("Exam not found!"));

        Question question = new Question();
        question.setQuestionText(request.getQuestionText());
        question.setOptionA(request.getOptionA());
        question.setOptionB(request.getOptionB());
        question.setOptionC(request.getOptionC());
        question.setOptionD(request.getOptionD());
        question.setCorrectAnswer(request.getCorrectAnswer());
        question.setExam(exam);

        return questionRepository.save(question);
    }

    public List<Question> getQuestionsByExam(Long examId) {
        return questionRepository.findByExamId(examId);
    }

    public void deleteQuestion(Long id) {
        questionRepository.deleteById(id);
    }
}
