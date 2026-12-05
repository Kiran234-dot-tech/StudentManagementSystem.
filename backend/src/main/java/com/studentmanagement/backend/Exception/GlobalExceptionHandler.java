package com.studentmanagement.backend.Exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice // it tellse to Spring boot This class handles exceptions from controllers globally.
public class GlobalExceptionHandler {
    private static final Logger logger =
             LoggerFactory.getLogger(GlobalExceptionHandler.class);

    // Student Not Found - 404
    @ExceptionHandler(StudentNotFoundException.class)
    public ResponseEntity<String> handleStudentNotFoundException(StudentNotFoundException studentNotFoundExcpetion){
        return new ResponseEntity<>(studentNotFoundExcpetion.getMessage(), HttpStatus.NOT_FOUND);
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
    public ResponseEntity<Map<String,String>> handleMethodArgumentNotValidException(MethodArgumentNotValidException methodex){
        HashMap<String , String> errors = new HashMap<>();
//        methodex.printStackTrace();

        methodex.getBindingResult()
                .getFieldErrors()
                .forEach(error ->
                        errors.put(error.getField() , error.getDefaultMessage())
                );
        return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
    }

     // Unexpected Exceptions - 500
    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleGlobalException(Exception ex){
        logger.error("Unexpected error occurred", ex);

        return new ResponseEntity<>("Something went wrong. Please try again later."
                                   ,HttpStatus.INTERNAL_SERVER_ERROR);
    }
//    Spring Data JPA typically wraps a database
//    uniqueness violation in a DataIntegrityViolationException
    @ExceptionHandler(DataIntegrityViolationException.class)
    public  ResponseEntity<String> handleDataIntegrityViolationException(DataIntegrityViolationException ex){
        return new ResponseEntity<>(
                "Email is already registered , please use another Email"
                , HttpStatus.CONFLICT
        );
    }
}
