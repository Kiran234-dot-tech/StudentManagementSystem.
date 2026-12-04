package com.studentmanagement.backend.Service;

import com.studentmanagement.backend.Model.Student;
import com.studentmanagement.backend.Repositry.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public List<Student> getAllStudents() {
        return repo
                .findAll();
    }

    public Student getStudentById(Long id) {
        return repo.findById((id))
                .orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Student not found with id :"+id));
    }

    public Student addStudent(Student student) {
        return repo
                .save(student);
    }

    public Student updateStudent(Student student, Long id) {
        Student existingStudent = repo.findById(id).orElseThrow();
        existingStudent.setStudentName(student.getStudentName());
        existingStudent.setStudentEmail(student.getStudentEmail());
        existingStudent.setStudentGpa(student.getStudentGpa());
        existingStudent.setStudentMajor(student.getStudentMajor());

        return repo.save(existingStudent);
    }

    public void deleteStudent(Long id) {
        repo.findById(id).orElseThrow();
        repo.deleteById(id);
    }
}
