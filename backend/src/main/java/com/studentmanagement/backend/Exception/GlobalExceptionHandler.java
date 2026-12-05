package com.studentmanagement.backend.Exception;

import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice // it tellse to Spring boot This class handles exceptions from controllers globally.
public class GlobalExceptionHandler {
    private static final Logger logger =
             LoggerFactory.getLogger(GlobalExceptionHandler.class);

    // Student Not Found - 404
    @ExceptionHandler(StudentNotFoundException.class)
    public ResponseEntity<ApiError> handleStudentNotFoundException(StudentNotFoundException ex, HttpServletRequest httprequest){
        ApiError apiError = new ApiError(
                LocalDateTime.now(),
                HttpStatus.NOT_FOUND.value(),
                HttpStatus.NOT_FOUND.getReasonPhrase(),
                ex.getMessage(),
                httprequest.getRequestURI()
        );
        return new ResponseEntity<>(apiError, HttpStatus.NOT_FOUND);
    }

    // here we are handling the one error at a time
    //user fix it one by one error
//    @ExceptionHandler(MethodArgumentNotValidException.class)
//    public ResponseEntity<String> handleMethodArgumentNotValidException(MethodArgumentNotValidException methodex){
//        String errormessage = methodex.getBindingResult()
//                .getFieldErrors()
//                .get(0)
//                .getDefaultMessage();
//        return new ResponseEntity<>(errormessage , HttpStatus.BAD_REQUEST);
//    }
    // Validation Errors - 400
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> handleMethodArgumentNotValidException(MethodArgumentNotValidException ex,HttpServletRequest httprequest){
        HashMap<String , String> errors = new HashMap<>();
//        methodex.printStackTrace();
        ex.getBindingResult()
                .getFieldErrors()
                .forEach(error ->
                        errors.put(error.getField() , error.getDefaultMessage())
                );
        String errMessage = String.join(";",
                errors.entrySet()
                        .stream()
                        .map(entry -> entry.getKey() +" : "+entry.getValue())
                        .toList()
                );
        ApiError apiError = new ApiError(
                LocalDateTime.now(),
                HttpStatus.BAD_REQUEST.value(),
                HttpStatus.BAD_REQUEST.getReasonPhrase(),
                errMessage,
                httprequest.getRequestURI()
        );
        return new ResponseEntity<>(apiError, HttpStatus.BAD_REQUEST);
    }

     // Unexpected Exceptions - 500
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleGlobalException(Exception ex,HttpServletRequest httprequest){
        logger.error("Unexpected error occurred", ex);
        String errormessage = "Something went wrong. Please try again later.";
        ApiError apiError = new ApiError(
                LocalDateTime.now(),
                HttpStatus.INTERNAL_SERVER_ERROR.value(),
                HttpStatus.INTERNAL_SERVER_ERROR.getReasonPhrase(),
                errormessage,
                httprequest.getRequestURI()
        );
        return new ResponseEntity<>(apiError
                                   ,HttpStatus.INTERNAL_SERVER_ERROR);
    }
//    Spring Data JPA typically wraps a database
//    uniqueness violation in a DataIntegrityViolationException
    @ExceptionHandler(DataIntegrityViolationException.class)
    public  ResponseEntity<ApiError> handleDataIntegrityViolationException(HttpServletRequest httprequest){
        String errormessage = "Email is already registered , please use another Email";
        ApiError apiError = new ApiError(
                LocalDateTime.now(),
                HttpStatus.CONFLICT.value(),
                HttpStatus.CONFLICT.getReasonPhrase(),
                errormessage,
                httprequest.getRequestURI()
        );
        return new ResponseEntity<>(
                apiError
                , HttpStatus.CONFLICT
        );
    }
}
