package com.examportal.backend.dto;

import lombok.Data;
import java.util.Map;

@Data
public class SubmitExamRequest {
    private Long examId;
    private Long userId;
    // key = questionId, value = "A", "B", "C", or "D"
    private Map<Long, String> answers;
}