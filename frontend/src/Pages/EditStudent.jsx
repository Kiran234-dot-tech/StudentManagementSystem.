import React from 'react'
import { useState } from 'react';
import { useParams } from 'react-router-dom';

import { useNavigate } from "react-router-dom";
import { updateStudent as updatedStudentAPI} from '../Services/studentServices';
import ErrorAlert from '../Component/Reusable componets/ErrorAlert';
import LoadingSpinner from '../Component/Reusable componets/LoadingSpinner';


// import STUDENTS_DATA from '../data/studentdata'; // no need when Lifting State 

function EditStudent({students,setStudents,refetch}) {
    const navigate = useNavigate();
    const {sid}=useParams();
    const selectedStudent = students.find(s => String(s.studentId) === sid);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    
    const [errors, setErrors] = useState({});

    const [editstudent,setEditstudent]=useState({
                                            studentName: selectedStudent?.studentName || "",
                                            studentEmail: selectedStudent?.studentEmail ||"",
                                            studentMajor: selectedStudent?.studentMajor || "",
                                            studentGpa: selectedStudent?.studentGpa ?? ""
                                            });

    function handleChange(e){
        setEditstudent((editDetails) => ({ ...editDetails, [e.target.name]: e.target.value }));

        setErrors((prev) =>({
             ...prev,[e.target.name] : ""
        }
        ))
    }

    if(!selectedStudent){
        return <h1>Student Record Not Found</h1>
    }

    function validateForm(){
    const newErrors = {};
    const pattern = /^[A-Za-z ]+$/;
    const name =editstudent.studentName.trim();
    if(name.length < 3){
      newErrors.studentName =
            "Name must contain at least 3 characters.";
    }
    else if(!pattern.test(name)){
      newErrors.studentName =
              "Name can contain only letters and spaces.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(editstudent.studentEmail.trim())){
      newErrors.studentEmail =
            "Please enter a valid email address.";
    }
    if(editstudent.studentMajor.trim() === ""){
      newErrors.studentMajor =
            "Student major is required.";
    }
    const gpa = Number(editstudent.studentGpa);
    if(editstudent.studentGpa === "" || gpa < 0 || gpa >10){
      newErrors.studentGpa =
            "GPA must be between 0 and 10.";
    }
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0; // if true no errors retured otherwise errors
  }

    async function handleSubmit(e){
        e.preventDefault();

        if(!validateForm()){
            return;
        }
        setError("");
        setLoading(true);
        try{
            // const response=await fetch(`http://localhost:8080/students/${sid}`,{
            //     method:"PUT",
            //     headers:{
            //         "Content-Type":"application/json"
            //     },
            //     body:JSON.stringify(editstudent)

            // });

            // if (!response.ok) {
            //    throw new Error(`Failed to update student: ${response.status}`);
            // }

            const updateStudent=await updatedStudentAPI(
                                                        Number(sid),
                                                        editstudent
                                                    );
            
            //to fetch latest data from database
            // await refetch();

            // setStudents(prev=>[...prev,updateStudent]); // we are not do like this

            //For PUT, the student already exists, so we need to replace the old student.
            setStudents(prev=>
                prev.map(student=>
                    student.studentId===updateStudent.studentId // if cuurent student is same as update student the place tge updated student data
                    ? updateStudent
                    :student
                )
            )
            // POST → ADD    → [...prev, newStudent]

            // PUT  → UPDATE → prev.map(...)

            // DELETE → REMOVE → prev.filter(...)

            //after update we need to go autonatically to the Students Page

            navigate('/students', {
                state: {
                    success: "Student details updated !"
                }
            });
        }
        catch(error){
            setError(error.message);
        }
        finally{
            setLoading(false);
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit} noValidate>
                {error && <ErrorAlert message={error}/>}
                <div className='d-flex flex-column row-gap-1'>
                    <label htmlFor="studentName">Name: </label>
                    <input type="text"
                           id='studentName' 
                           name='studentName' 
                           required 
                           value={editstudent.studentName} 
                           onChange={handleChange} 
                           minLength={3} 
                           maxLength={50}/> 

                    {errors.studentName && (
                        <p className="text-danger">
                            {errors.studentName}
                        </p>
                    )}

                    <label htmlFor="studentEmail">E-mail: </label>
                    <input type="email" 
                           id='studentEmail' 
                           name='studentEmail' 
                           value={editstudent.studentEmail} 
                           onChange={handleChange}  
                           required
                           maxLength={100}/> 
                    {errors.studentEmail && (
                        <p className="text-danger">
                            {errors.studentEmail}
                        </p>
                    )}

                    <label htmlFor="studentMajor">Course: </label>
                    <input type="text" 
                           id='studentMajor' 
                           name='studentMajor'  
                           value={editstudent.studentMajor} 
                           onChange={handleChange}  
                           required
                           minLength={2}
                           maxLength={50}/> 
                    {errors.studentMajor && (
                        <p className="text-danger">
                            {errors.studentMajor}
                        </p>
                    )}

                    <label htmlFor="studentGpa">GPA: </label>
                    <input
                        type="number"
                        id="studentGpa"
                        name="studentGpa"
                        required
                        min={0}
                        max={10}
                        value={editstudent.studentGpa}
                        onChange={handleChange}
                        step="0.01"
                    />
                    {errors.studentGpa && (
                        <p className="text-danger">
                            {errors.studentGpa}
                        </p>
                    )}

                </div>
                <button type="submit" disabled={loading} className='btn btn-primary m-2 '>
                    {loading ? <LoadingSpinner color="primary" message="Updating student..." /> : "Update Student"}
                </button>
                <button type='button' className='btn btn-warning mt-2' 
                onClick={()=>{
                    setEditstudent({
                        studentName: selectedStudent.studentName,
                        studentEmail: selectedStudent.studentEmail,
                        studentMajor: selectedStudent.studentMajor,
                        studentGpa: selectedStudent.studentGpa
                    });
                    setErrors({});
                    setError("");
                }}>
                    Reset Edit
                </button>
            </form>
        </div>
    )
}

export default EditStudent

 // complete flow of editing data sed to backend and get the updated data
 
// Edit Form
//    ↓
// PUT /students/:sid
//    ↓
// Backend updates DB
//    ↓
// response.json()
//    ↓
// updatedStudent
//    ↓
// map() → replace old student
//    ↓
// navigate("/students")
