import React, { useState } from 'react'

interface StudentForm {
  fullName: string
  email: string
  phone: string
  course: string
  password: string
}

const StudentRegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<StudentForm>({
    fullName: '',
    email: '',
    phone: '',
    course: '',
    password: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Student Registered ✅', formData)
    alert(`Welcome to CodePulse, ${formData.fullName}!`)
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-800 px-4 w-full'>
      <div className='w-full max-w-md bg-white rounded-2xl shadow-xl p-8'>
        <h1 className='text-3xl bg-slate-800 font-bold text-center text-white mb-6'>
          CodePulse Student Registration
        </h1>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block bg-gray-100 text-sm font-medium text-gray-700'>
              Full Name
            </label>
            <input
              type='text'
              name='fullName'
              value={formData.fullName}
              onChange={handleChange}
              required
              className='w-full text-black bg-gray-100 mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500'
              placeholder='Enter your full name'
            />
          </div>

          <div>
            <label className='block bg-gray-100 text-sm font-medium text-gray-700'>
              Email Address
            </label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              required
              className='w-full text-black bg-gray-100 mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500'
              placeholder='example@email.com'
            />
          </div>

          <div>
            <label className='block bg-gray-100 text-sm font-medium text-gray-700'>
              Phone Number
            </label>
            <input
              type='tel'
              name='phone'
              value={formData.phone}
              onChange={handleChange}
              required
              className='w-full text-black bg-gray-100 mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500'
              placeholder='+234 800 000 0000'
            />
          </div>

          <div>
            <label className='block bg-gray-100 text-sm font-medium text-gray-700'>
              Course
            </label>
            <select
              name='course'
              value={formData.course}
              onChange={handleChange}
              required
              className='w-full text-black bg-gray-100 mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500'
            >
              <option className='text-black' value=''>
                Select a course
              </option>
              <option className='text-black' value='Web Development'>
                Web Development
              </option>
              <option className='text-black' value='App Development'>
                App Development
              </option>
              <option className='text-black' value='Game Development'>
                Game Development
              </option>
              <option className='text-black' value='Crypto Currency'>
                Crypto Currency
              </option>
              <option className='text-black' value='Graphic Design'>
                Graphic Design
              </option>
            </select>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700'>
              Password
            </label>
            <input
              type='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              required
              className='w-full text-black mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500'
              placeholder='********'
            />
          </div>

          <button
            type='submit'
            className='w-full py-3 bg-slate-800 text-white font-semibold rounded-lg shadow-md hover:bg-slate-700 transition'
          >
            Register
          </button>
        </form>

        {/* Footer */}
        <p className='text-center text-gray-600 text-sm mt-6'>
          Already have an account?{' '}
          <a href='#' className='text-slate-400 font-semibold'>
            Login
          </a>
        </p>
      </div>
    </div>
  )
}

export default StudentRegistrationForm
