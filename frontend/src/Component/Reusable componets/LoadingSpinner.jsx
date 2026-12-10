import React from 'react'

function LoadingSpinner({color , message}) {
  return (
    <div>
        <div className={`spinner spinner-border text-${color}`} 
             role='status'
             >
        <span className='visually-hiddden' >Lodaing...</span>
        </div>
         {message}
    </div>
  )
}

export default LoadingSpinner