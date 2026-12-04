package com.studentmanagement.backend.Controller;

import com.studentmanagement.backend.Model.Student;
import com.studentmanagement.backend.Service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@CrossOrigin
@RestController
@RequestMapping("/api")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service){

        this.service = service;
    }
    @GetMapping("/students")
    public ResponseEntity<List<Student>> getAllStudents(){
        try {
            List<Student> students = service.getAllStudents();
            return new ResponseEntity<>(students, HttpStatus.OK);
        }catch (Exception e){
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    @GetMapping("/students/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        Student student = service.getStudentById(id);

        return ResponseEntity.ok(student);
    }
}
