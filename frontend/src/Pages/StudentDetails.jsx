import React from 'react';
import { useParams } from 'react-router-dom';
// import STUDENTS_DATA from '../data/studentdata';

function StudentDetails({students} ) {
    const { sid } = useParams();

    const student = students.find((s) => String(s.studentId) === sid);

    if (!student) {
        return (
            <div>
                <h1>Student Not Found</h1>
            </div>
        );
    }

    return (
        <div className='mt-10'>
            <br /> <br />
            <h1><i>Student id:</i> {student.studentId}</h1>
            <h1>Student name: {student.studentName}</h1>
            <h1>Student email: {student.studentEmail}</h1>
            <h1>Student gpa: {student.studentGpa}</h1>
            <h1>Student Course: {student.studentMajor}</h1>
        </div>
    );
}

export default StudentDetails;
