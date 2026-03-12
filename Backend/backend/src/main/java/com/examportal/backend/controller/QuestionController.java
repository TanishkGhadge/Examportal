package com.examportal.backend.controller;

import com.examportal.backend.dto.QuestionRequest;
import com.examportal.backend.model.Question;
import com.examportal.backend.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    @Autowired private QuestionService questionService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Question> add(@RequestBody QuestionRequest request) {
        return ResponseEntity.ok(questionService.addQuestion(request));
    }

    @GetMapping("/exam/{examId}")
    public ResponseEntity<List<Question>> getByExam(
            @PathVariable Long examId) {
        return ResponseEntity.ok(
            questionService.getQuestionsByExam(examId));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        questionService.deleteQuestion(id);
        return ResponseEntity.ok("Question deleted!");
    }
}