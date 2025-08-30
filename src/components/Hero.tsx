const Hero = () => {
  return (
    <section className='text-center py-20 bg-gradient-to-b from-sky-50 to-white'>
      <h1 className='text-4xl font-bold text-slate-900'>
        Learn. Build. Innovate.
      </h1>
      <p className='mt-4 text-lg text-slate-600'>
        CodePulse Academy empowers you with the skills to become a world-class
        developer.
      </p>
      <div className='mt-6 space-x-4'>
        <a
          href='#'
          className='bg-sky-500 text-white px-6 py-3 rounded-md font-medium hover:bg-sky-600'
        >
          Get Started
        </a>
        <a
          href='#'
          className='border border-sky-500 text-sky-500 px-6 py-3 rounded-md font-medium hover:bg-sky-100'
        >
          View Courses
        </a>
      </div>
    </section>
  )
}

export default Hero
