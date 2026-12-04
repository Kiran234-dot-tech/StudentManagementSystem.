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
    @PostMapping("/students")
    public ResponseEntity<Student> addStudent(@RequestBody Student student){
       try {
           Student savedStudent= service.addStudent(student);
           return  new ResponseEntity<>(savedStudent,HttpStatus.CREATED);
       } catch (Exception e) {
           return  new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
       }
    }
    @PutMapping("/students/{id}")
    public  ResponseEntity<Student> updateStudent(@PathVariable Long id,@RequestBody Student student){
        try {
            Student upadatestudent = service.updateStudent(student,id);
            return new ResponseEntity<>(upadatestudent , HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        catch (Exception e){
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    @DeleteMapping("/students/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id){
        try {
            service.deleteStudent(id);
            return ResponseEntity.noContent().build(); // Successful deletion → 204
//            return new ResponseEntity<>("Deleted Sucessfully",HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return  new ResponseEntity<>("No product Found ",HttpStatus.NOT_FOUND);
        }catch (Exception e){
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
