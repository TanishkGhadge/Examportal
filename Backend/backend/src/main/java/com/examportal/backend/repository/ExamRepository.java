package com.examportal.backend.repository;

import com.examportal.backend.model.Exam;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExamRepository extends JpaRepository<Exam, Long> {
    List<Exam> findByActiveTrue(); // gets only active exams
}