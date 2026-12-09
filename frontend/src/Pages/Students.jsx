import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { deleteStudent  as deleteStudentAPI} from '../Services/studentServices';
import { useLocation } from 'react-router-dom';

function Students({students,setStudents,refetch}) {
    const navigate=useNavigate();

    const [searchTerm,setSearchTerm]=useState("");

    const [selectStudentMajor,setSelectStudentMajor]=useState("ALL");
    const [success , setSuccess] = useState("");
    const [error,setError] = useState("");
    const location = useLocation();
    const [deletingId, setDeletingId] = useState(null);
    const [studentToDelete, setStudentToDelete] = useState(null);
    const [sortOption,setSortOption] = useState("default");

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

        // const result = confirm("Are you sure you want to delete this student?");
        //  if (!result) return;
        setSuccess("");
        setError("");
        setDeletingId(sid);
        try{
            await deleteStudentAPI(sid);
            //to fetch latest data from database
            // await refetch();
            setStudentToDelete(null);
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
        finally{
            setDeletingId(null);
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

    const sortedStudents = [...filterStudents].sort((a,b)=>{
        switch(sortOption){
            case "name-asc" : 
                return a.studentName.localeCompare(b.studentName);
            case "name-desc":
                return b.studentName.localeCompare(a.studentName);
            case "gpa-asc": 
                return Number(a.studentGpa) - Number(b.studentGpa);
            case "gpa-desc": 
                return Number(b.studentGpa) - Number(a.studentGpa);
            default:
                return 0;
        }
    })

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

            <select value={sortOption}
                    onChange={(e)=>setSortOption(e.target.value)}
            >
                <option value="default">Default sort</option>
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="gpa-asc">GPA (LOW-HIGH)</option>
                <option value="gpa-desc">GPA (HIGH-LOW)</option>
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
                    {
                        students.length === 0  ? (
                        <tr>
                            <td className='text-center' colSpan={6}>
                                NO Students Found. Add your first student!
                            </td>
                        </tr>
                        )
                    :
                    filterStudents.length > 0 ?
                        sortedStudents.map(student => (
                            <tr key={student.studentId}>
                                <td>{student.studentId}</td>
                                <td>{student.studentName}</td>
                                <td>{student.studentEmail}</td>
                                <td>{student.studentMajor}</td>
                                <td>{student.studentGpa}</td>
                                <td className='d-flex column-gap-2'>
                                  <button className='btn btn-primary' onClick={()=>viewDetails(student.studentId)}>View</button>
                                  <button className='btn btn-warning' onClick={()=>editDetails(student.studentId)}>Edit</button>
                                  <button className='btn btn-danger' 
                                  disabled={deletingId !== null}

                                   onClick={()=>setStudentToDelete(student)}>
                                    {deletingId === student.studentId ?(
                                            <>
                                                <span
                                                    className="spinner-border spinner-border-sm me-2"
                                                    role="status"
                                                    aria-hidden="true"
                                                ></span>
                                                Deleting...
                                            </>
                                        )
                                    :(
                                        "Delete"
                                    )}
                                    </button>
                                </td>
                            </tr>
                        ))
                        : 
                        (<tr>
                            <td colSpan={6} className='text-center'>
                                 No matching students found.
                            </td>
                        </tr>
                        )
                      }
                </tbody> 
            </table>
            {studentToDelete && (
                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    role="dialog"
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">

                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Confirm Deletion
                                </h5>

                                <button
                                    type="button"
                                    disabled={deletingId !== null}
                                    className="btn-close"
                                    onClick={() => setStudentToDelete(null)}
                                ></button>
                            </div>

                            <div className="modal-body">
                                <p>
                                    Are you sure you want to delete{" "}
                                    <strong>{studentToDelete.studentName}</strong>?
                                </p>
                                <p className="text-danger">
                                    This action cannot be undone.
                                </p>
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    disabled={deletingId !== null}
                                    className="btn btn-secondary"
                                    onClick={() => setStudentToDelete(null)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    disabled={deletingId !== null}
                                    onClick={() => {
                                        deleteStudent(studentToDelete.studentId);
                                    }}
                                >
                                    {deletingId === studentToDelete.studentId ?
                                    (
                                        <>
                                        <span   className='spinner-border spinner-border-sm me-2 ' 
                                                role='status' 
                                                aria-hidden="true">
                                                    Deleting...
                                        </span>
                                        </>
                                    ):(
                                        "Confirm Delete"
                                    )}
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Students;
