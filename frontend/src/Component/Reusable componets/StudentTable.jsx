//to display info to ui - responsiblty

import React from 'react'
import LoadingSpinner from './LoadingSpinner'

function StudentTable({students , onView , onEdit ,onDelete ,deletingId ,totalStudents}) {
  return (
    <div>
        <table className="table table-hover">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Name</th>
                        <th scope="col">Email</th>
                        <th scope="col">Major</th>
                        <th scope="col">GPA</th>
                        <th scope="col">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        students.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center">
                                    {totalStudents === 0
                                            ? "No students found. Add your first student!"
                                            : "No matching students found."}
                                </td>
                            </tr>
                            )
                    :
                     students.map(student => (
                            <tr key={student.studentId}>
                                <td>{student.studentId}</td>
                                <td>{student.studentName}</td>
                                <td>{student.studentEmail}</td>
                                <td>{student.studentMajor}</td>
                                <td>{student.studentGpa}</td>
                                <td className='d-flex column-gap-2'>
                                  <button className='btn btn-primary' onClick={()=>onVeiw(student.studentId)}>View</button>
                                  <button className='btn btn-warning' onClick={()=>onEdit(student.studentId)}>Edit</button>
                                  <button className='btn btn-danger' 
                                   disabled={deletingId !== null}

                                   onClick={()=>onDelete(student)}>
                                      {deletingId === student.studentId
                                        ? <LoadingSpinner color="light"  message="Deleting..."/>
                                        : "Delete"}
                                  </button>
                                </td>
                            </tr>
                        ))
                      }
                </tbody> 
            </table>
    </div>
  )
}

export default StudentTable