package com.examportal.backend.controller;

import com.examportal.backend.dto.ExamRequest;
import com.examportal.backend.model.Exam;
import com.examportal.backend.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exams")
public class ExamController {

    @Autowired private ExamService examService;

    // ADMIN only
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Exam> create(@RequestBody ExamRequest request) {
        return ResponseEntity.ok(examService.createExam(request));
    }

    // ADMIN sees all exams
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Exam>> getAll() {
        return ResponseEntity.ok(examService.getAllExams());
    }

    // STUDENTS see only active exams
    @GetMapping("/active")
    public ResponseEntity<List<Exam>> getActive() {
        return ResponseEntity.ok(examService.getActiveExams());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Exam> getById(@PathVariable Long id) {
        return ResponseEntity.ok(examService.getExamById(id));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        examService.deleteExam(id);
        return ResponseEntity.ok("Exam deleted!");
    }
}