import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { deleteStudent  as deleteStudentAPI} from '../Services/studentServices';
import { useLocation } from 'react-router-dom';
import SuccessAlert from '../Component/Reusable componets/SuccessAlert';
import ErrorAlert from '../Component/Reusable componets/ErrorAlert';
import LoadingSpinner from '../Component/Reusable componets/LoadingSpinner';
import StudentTable from '../Component/Reusable componets/StudentTable';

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

    const [currentPage , setCurrentPage] = useState(1);
    const [pageSize,setPageSize] = useState(5);


    const [updatesuccess, setUpadteSuccess] = useState(
        location.state?.success || ""
    );
    useEffect(() => {
        if (location.state?.success) {
            setUpadteSuccess(location.state.success);
            navigate(location.pathname, { replace: true, state: null });
        }
    }, [location, navigate]);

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

    //pagaination after sorting

    const totalPages = Math.max(
                            Math.ceil(sortedStudents.length / pageSize),
                            1
                        );

    const startIndex = (currentPage-1)*pageSize; //array indicess
    const endIndex = startIndex + pageSize;

    const currentStudents =  sortedStudents.slice(startIndex,endIndex);

    //Handle page changes after deleting records.
    useEffect(()=>{
        if(currentPage > totalPages){
            setCurrentPage(Math.max(totalPages , 1));
        }
    },[totalPages,currentPage]);

    //navagable page buttons 
    const pages = Array.from({length : totalPages} ,(_ , index) => index + 1);

    


    return (
        <div className="container mt-4">
            {error && <ErrorAlert message={error}/>}
            {success && <SuccessAlert message={success}/>}
            {updatesuccess && <SuccessAlert message={updatesuccess}/>}
            <h1>Students List</h1>

            <input type="text"  className='w-50'
                name='search'
                value={searchTerm}
                placeholder="Search student..."
                onChange={e=>{
                     setSearchTerm(e.target.value);
                     setCurrentPage(1);
                    }}
            />

            <select value={selectStudentMajor} onChange={(e) =>{
                                                        setSelectStudentMajor(e.target.value);
                                                        setCurrentPage(1);
                                                }}>
                <option value="ALL">All Majors</option>
                {uniqueStudentMajors.map(studentMajor=>(
                    <option key={studentMajor} value={studentMajor}>{studentMajor}</option>
                ))}
            </select>

            <select value={sortOption}
                    onChange={(e)=>{
                        setSortOption(e.target.value);
                        setCurrentPage(1);
                    }
                    }
            >
                <option value="default">Default sort</option>
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="gpa-asc">GPA (LOW-HIGH)</option>
                <option value="gpa-desc">GPA (HIGH-LOW)</option>
            </select>
            {/* Table Displaying */}
            <StudentTable students={currentStudents}
                          onView={viewDetails}
                          onEdit={editDetails}
                          onDelete={setStudentToDelete}
                          deletingId={deletingId}
                          totalStudents={students.length}
                          />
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
                                        <LoadingSpinner color="light" message="Deleting..."/>
                                    ):(
                                        "Confirm Delete"
                                    )}
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}
            <div className='pagination'>
                <button onClick={()=>setCurrentPage(prev => prev -1) } className='btn btn-primary m-2'
                        disabled={currentPage === 1}>
                    Previous
                </button> 

                {pages.map((page)=>(
                    <button key={page} 
                            className={`btn btn-sm rounded-circle ${
                                currentPage === page ? 'btn-primary' : 'btn-light'
                            }`}
                            onClick={()=>setCurrentPage(page)}>
                        {page}
                    </button>
                ))}
                <button onClick={()=>setCurrentPage(prev => prev +1)} className='btn btn-primary m-2'
                        disabled={currentPage === totalPages}>
                    Next
                </button> <br />

                <span>Page {currentPage} of {totalPages}</span>

            </div>
        </div>
    );
}

export default Students;


// Why does this work?, when we reset 1 to cuuent page
// Whenever the user changes either filter:
// 1. React updates the search/filter state.
// 2. Current page resets to 1.
// 3. Filtering runs again.
// 4. Sorting runs again.
// 5. Pagination recalculates.
// 6. The first page of matching students appears.