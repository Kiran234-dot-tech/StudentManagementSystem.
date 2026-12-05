
package com.studentmanagement.backend.Model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long studentId;

    @NotBlank(message = "Student name is Required")
    @Column(nullable = false, length = 50)
    private String studentName;

    @NotBlank(message = "Email is Required")
    @Email(message = "Enter valid email address")
    @Column(nullable = false, unique = true, length = 100)
    private String studentEmail;

    @NotBlank(message = "Major is Required")
    @Column(nullable = false, length = 50)
    private String studentMajor;

    @NotNull(message = "GPA is Required")
    @DecimalMin(value = "0.0" , message = "GPA must be atleast 0")
    @DecimalMax(value = "10.0" , message = "GPA cannot exceed 10")
    @Column(precision = 4, scale = 2)
    private BigDecimal studentGpa;

    public Student() {
    }

    public Long getStudentId() {
        return studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getStudentEmail() {
        return studentEmail;
    }

    public void setStudentEmail(String studentEmail) {
        this.studentEmail = studentEmail;
    }

    public String getStudentMajor() {
        return studentMajor;
    }

    public void setStudentMajor(String studentMajor) {
        this.studentMajor = studentMajor;
    }

    public BigDecimal getStudentGpa() {
        return studentGpa;
    }

    public void setStudentGpa(BigDecimal studentGpa) {
        this.studentGpa = studentGpa;
    }

    @Override
    public String toString() {
        return "Student{" +
                "studentId=" + studentId +
                ", studentName='" + studentName + '\'' +
                ", studentEmail='" + studentEmail + '\'' +
                ", studentMajor='" + studentMajor + '\'' +
                ", studentGpa=" + studentGpa +
                '}';
    }
}
