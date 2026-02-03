package com.taskmanager.dto;

import com.taskmanager.model.enums.Priority;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UpdateTaskRequest {

    private String title;
    private String description;
    private Priority priority;
    private LocalDateTime dueDate;
}