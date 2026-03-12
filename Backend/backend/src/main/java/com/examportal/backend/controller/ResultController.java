package com.examportal.backend.controller;

import com.examportal.backend.dto.SubmitExamRequest;
import com.examportal.backend.model.Result;
import com.examportal.backend.service.ResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
public class ResultController {

    @Autowired private ResultService resultService;

    @PostMapping("/submit")
    public ResponseEntity<Result> submit(
            @RequestBody SubmitExamRequest request) {
        return ResponseEntity.ok(resultService.submitExam(request));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Result>> byUser(@PathVariable Long userId) {
        return ResponseEntity.ok(resultService.getResultsByUser(userId));
    }

    @GetMapping("/exam/{examId}")
    public ResponseEntity<List<Result>> byExam(@PathVariable Long examId) {
        return ResponseEntity.ok(resultService.getResultsByExam(examId));
    }
}