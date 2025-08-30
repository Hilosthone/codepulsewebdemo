import { useState } from 'react'
import Form from './StudentRegistrationForm'

const Header = () => {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <header className='flex justify-between items-center px-10 py-4 bg-slate-800 text-white sm:flex-row flex-col'>
      <div className='font-bold text-xl mb-2'>CodePulse Academy</div>
      <nav className='space-x-5'>
        <a href='#' className='text-slate-300 hover:text-white'>
          Home
        </a>
        <a href='#' className='text-slate-300 hover:text-white'>
          Courses
        </a>
        <a href='#' className='text-slate-300 hover:text-white'>
          About
        </a>
        <a href='#' className='text-slate-300 hover:text-white'>
          Contact
        </a>
        <a
          href='#'
          onClick={() => setIsFormOpen(true)}
          className='bg-sky-500 text-white px-3 py-1 my-2 rounded-md hover:bg-sky-600'
        >
          Enroll Now
        </a>
      </nav>

      {isFormOpen && (
        <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50'>
          <div className='bg-white p-6 rounded-lg shadow-lg'>
            <h2 className='text-xl font-bold mb-4'>Enroll in a Course</h2>
            <Form />
            <button
              className='mt-4 text-red-500'
              onClick={() => setIsFormOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
