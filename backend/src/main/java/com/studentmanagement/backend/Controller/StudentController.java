package com.studentmanagement.backend.Controller;

import com.studentmanagement.backend.Model.Student;
import com.studentmanagement.backend.Service.StudentService;
import jakarta.validation.Valid;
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
        List<Student> students = service.getAllStudents();
        return ResponseEntity.ok(students);
    }
    @GetMapping("/students/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        Student student = service.getStudentById(id);
        return ResponseEntity.ok(student);
    }
    @PostMapping("/students")
    public ResponseEntity<Student> addStudent(@Valid @RequestBody Student student){
        Student savedStudent = service.addStudent(student);
        return new ResponseEntity<>(savedStudent, HttpStatus.CREATED);
    }
    @PutMapping("/students/{id}")
    public  ResponseEntity<Student> updateStudent(@PathVariable Long id,@Valid @RequestBody Student student){
        Student updatedStudent = service.updateStudent(student, id);
        return ResponseEntity.ok(updatedStudent);
    }
    @DeleteMapping("/students/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id){
        service.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/test-error")
    public ResponseEntity<?> testError(){
        service.testServerError();
        return ResponseEntity.ok().build();
    }
}
