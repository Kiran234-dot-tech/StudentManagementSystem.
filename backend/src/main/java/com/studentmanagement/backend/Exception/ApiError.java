package com.studentmanagement.backend.Exception;


import java.time.LocalDateTime;
import java.util.Date;

public class ApiError {
    // it is our goal return to frontend to handle errors consitent
//    Field	Purpose
//    timestamp	When the error occurred
//    status	HTTP status code (404, 409, 500...)
//    error	Status description
//    message	Meaningful error message
//    path	API endpoint where the error occurred
//    {
//        "timestamp": "2026-12-05T22:30:00",
//            "status": 409,
//            "error": "Conflict",
//            "message": "Email is already registered.",
//            "path": "/api/students"
//    }

    private LocalDateTime timestamp;
    private int status;
    private String error;
    private String message;
    private String path;

    public ApiError(LocalDateTime timestamp, int status,
                    String error, String message, String path) {
        this.timestamp = timestamp;
        this.status = status;
        this.error = error;
        this.message = message;
        this.path = path;
    }
    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public int getStatus() {
        return status;
    }

    public String getError() {
        return error;
    }

    public String getMessage() {
        return message;
    }

    public String getPath() {
        return path;
    }
}
