import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { deleteStudent  as deleteStudentAPI} from '../Services/studentServices';
import { useLocation } from 'react-router-dom';

function Students({students,setStudents}) {
    const navigate=useNavigate();

    const [searchTerm,setSearchTerm]=useState("");

    const [selectStudentMajor,setSelectStudentMajor]=useState("ALL");
    const [success , setSuccess] = useState("");
    const [error,setError] = useState("");
    const location = useLocation();

    const [updatesuccess, setUpadteSuccess] = useState(
        location.state?.success || ""
    );

    function viewDetails(sid){
      navigate(`/students/${sid}`);
    }

    function editDetails(sid){
      navigate(`/students/edit/${sid}`);
    }

    async function deleteStudent(sid){

        const result = confirm("Are you sure you want to delete this student?");
        setSuccess("");
        setError("");
        if (!result) return;
        try{
            await deleteStudentAPI(sid);
            setSuccess("Student deleted successfully!");

            setStudents(prev=>
                prev.filter(student=> student.studentId!==sid) //returning
            );
           
           
        //    Backend operation succeeds
        //             ↓
        //     Update React state

        }
        catch(error){
            setError(error.message);
        }
        

        // if(result){
        //     const remainingStudents= students.filter(student=> student.studentId!==sid); // just return the elements which are remaing after deletion
        //    setStudents(remainingStudents);
        // }
    }


    const search = searchTerm.toLowerCase().trim();
    //filter the students with the search term
    //edge case: 
    const filterStudents=students.filter(student=>
        (student.studentName.toLowerCase().includes(search)
        || 
          student.studentEmail.toLowerCase().includes(search)
        ||
        student.studentMajor.toLowerCase(). includes(search))
       && 
       (
         selectStudentMajor==="ALL" || student.studentMajor===selectStudentMajor
       )
    )

    //to extract uniqe major elements

    const studentMajors = students.map(student => student.studentMajor);
    //place to set to get the uniqe majors
    //convert the set back to array

    const uniqueStudentMajors = [...new Set(studentMajors)];

    return (
        <div className="container mt-4">
            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}
            {success && <div className='alert alert-success' role='alert'>{success}</div>}
            {updatesuccess && <div className='alert alert-success' role='alert'>{updatesuccess}</div>}
            <h1>Students List</h1>

            <input type="text"  className='w-50'
                name='search'
                value={searchTerm}
                placeholder="Search student..."
                onChange={e=> setSearchTerm(e.target.value)}
            />

            <select value={selectStudentMajor} onChange={(e) => setSelectStudentMajor(e.target.value)}>
                <option value="ALL">All Majors</option>
                {uniqueStudentMajors.map(studentMajor=>(
                    <option key={studentMajor} value={studentMajor}>{studentMajor}</option>
                ))}
            </select>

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
                    {filterStudents.length > 0 ?
                        filterStudents.map(student => (
                            <tr key={student.studentId}>
                                <td>{student.studentId}</td>
                                <td>{student.studentName}</td>
                                <td>{student.studentEmail}</td>
                                <td>{student.studentMajor}</td>
                                <td>{student.studentGpa}</td>
                                <td className='d-flex column-gap-2'>
                                  <button className='btn btn-primary' onClick={()=>viewDetails(student.studentId)}>View</button>
                                  <button className='btn btn-warning' onClick={()=>editDetails(student.studentId)}>Edit</button>
                                  <button className='btn btn-danger' onClick={()=>deleteStudent(student.studentId)}>Delete</button>
                                </td>
                            </tr>
                        )): 
                        (<tr>
                            <td colSpan={6} className='text-center'>
                                 No Student found
                            </td>
                        </tr>
                        )
                      }
                </tbody> 
            </table>
        </div>
    );
}

export default Students;
