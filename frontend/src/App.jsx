import { useEffect, useState } from 'react'

import { Navigate, Route, Routes } from 'react-router-dom'
import { getAllStudents } from './Services/studentServices'
import Home from './Pages/Home'
import Navbar from './Component/Navbar/Navbar'
import Students from './Pages/Students'
import AddStudent from './Pages/AddStudent'
import StudentDetails from './Pages/StudentDetails'
import EditStudent from './Pages/EditStudent'

import useFecth from './Hooks/useFecth'


function App() {
  const {
        data: students,
        setData: setStudents,
        loading,
        error,
        refetch
    } = useFecth(getAllStudents);


   // Use API data as students
    // if (!loading && !error && students.length === 0) {
    //     setStudents(data);
    // }

    if (loading) {
        return (
          <div className='text-center'>
            {/* //spinner */}
            <div className='spinner-border text-primary' role='status'>
               <span className='visually-hidden'>
                 Loading...
               </span>
            </div>
            <p className="mt-2">Loading students...</p>
          </div>
        )
    }

    if (error !== "") {
        return (
          <div className='alert alert-danger mt-4' role='alert'>
            <h4 className="alert-heading">Unable to load students!</h4>
            <p>{error}</p>
          </div>
        )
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
          <Route path='/students' element={<Students students={students} setStudents={setStudents} refetch={refetch}/>}></Route>
          <Route path='/students/:sid' element={<StudentDetails students={students} refetch={refetch} />}></Route>
          <Route path='/add-student' element={<AddStudent students={students} setStudents={setStudents} refetch={refetch}/>}></Route>
          <Route path='/students/edit/:sid' element={<EditStudent students={students} setStudents={setStudents} refetch={refetch}/>}></Route>

          <Route path='*' element={<h2>404 - Page Not Found</h2>} />
        </Routes>
       </div>
    </>
  )
}

export default App

