import { useEffect, useState } from 'react'

import { Navigate, Route, Routes } from 'react-router-dom'
import { getAllStudents } from './Services/studentServices'
import Home from './Pages/Home'
import Navbar from './Component/Navbar/Navbar'
import Students from './Pages/Students'
import AddStudent from './Pages/AddStudent'
import StudentDetails from './Pages/StudentDetails'
import EditStudent from './Pages/EditStudent'
import STUDENTS_DATA from './data/studentdata'

import useFecth from './Hooks/useFecth'


function App() {
  const {
        data: students,
        setData: setStudents,
        loading,
        error
    } = useFecth(getAllStudents);


   // Use API data as students
    // if (!loading && !error && students.length === 0) {
    //     setStudents(data);
    // }

    // This copies the fetched data into the shared state used by your CRUD pages.
    useEffect(() => {
        if (students) {
            setStudents(students);   
        }
    }, [students]);

    if (loading) {
        return <h1>Data Loading....</h1>;
    }

    if (error !== "") {
        return <h1>{error}</h1>;
    }
    
  return (
    <>
      <Navbar/>
       <div className='container mt-4'>
        <h1>Student Managemnt System</h1>
        <h1>Welcome to Application</h1>
        <Routes>
          <Route path='/' element={<Navigate to='/home' replace />} />

          <Route path='/home'  element={<Home/>} ></Route>
          <Route path='/students' element={<Students students={students} setStudents={setStudents}/>}></Route>
          <Route path='/students/:sid' element={<StudentDetails students={students} />}></Route>
          <Route path='/add-student' element={<AddStudent students={students} setStudents={setStudents}/>}></Route>
          <Route path='/students/edit/:sid' element={<EditStudent students={students} setStudents={setStudents}/>}></Route>

          <Route path='*' element={<h2>404 - Page Not Found</h2>} />
        </Routes>
       </div>
    </>
  )
}

export default App

