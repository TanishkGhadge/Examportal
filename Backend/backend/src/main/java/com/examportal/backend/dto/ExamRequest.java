package com.examportal.backend.dto;

import lombok.Data;

@Data
public class ExamRequest {
    private String title;
    private String description;
    private int durationMinutes;
    private boolean active;
}