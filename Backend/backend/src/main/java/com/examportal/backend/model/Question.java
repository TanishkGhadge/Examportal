package com.examportal.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "questions")
@Data
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String questionText;

    private String optionA;
    private String optionB;
    private String optionC;
    private String optionD;

    private String correctAnswer;  // "A", "B", "C", or "D"

    @ManyToOne
    @JoinColumn(name = "exam_id")
    private Exam exam;
}