import API_BASE_URL from "./api";


async function handleResponse(response){
    const data = response.status === 204
                 ? null
                 : await response.json();
    if(!response.ok){
        throw new Error(data?.message || "Something went wrong");
    }
    return data;
}
// GET: Fetch all students
export async function getAllStudents(){
    const response = await fetch(`${API_BASE_URL}/students`);
    return handleResponse(response);
}
// GET: Fetch student by ID
export async function getStudentById(studentId) {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`);
    return handleResponse(response);
}

// POST: Add student
export async function addStudent(student) {
    const response = await fetch(`${API_BASE_URL}/students`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });
    return handleResponse(response);
}

// PUT: Update student
export async function updateStudent(studentId, student) {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });
    return handleResponse(response);
}

// DELETE: Delete student
export async function deleteStudent(studentId) {
    const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
        method: "DELETE"
    });
   return handleResponse(response);
    //     return await response.json(); this not correct
    // Because the backend returned 204 without any JSON data.
    // Calling response.json() would cause an error similar to: unexpected end of JSON input
}

// studentService.js = How do I communicate with the backend?
// useFetch.js = How do I manage fetching inside React?

//  // Function	HTTP    method	Endpoint	          Returns

// getAllStudents()	      GET	/students	        Student array
// getStudentById(studentId)	  GET	/students/{id}	    Student object
// addStudent(student)	  POST	/students	         Created student
// updateStudent(studentId, student)	PUT	/students/{id}	Updated student
// deleteStudent(studentId)	  DELETE	/students/{id}	Nothing (204)