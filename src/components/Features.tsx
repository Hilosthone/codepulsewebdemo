const Features = () => {
  return (
    <section className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 px-10 py-16 text-center'>
      <div>
        <h3 className='text-xl font-semibold text-slate-900 mb-2'>
          💻 Web Development
        </h3>
        <p className='text-slate-600'>
          Master HTML, CSS, JavaScript, and modern frameworks.
        </p>
      </div>
      <div>
        <h3 className='text-xl font-semibold text-slate-900 mb-2'>
          📱 App Development
        </h3>
        <p className='text-slate-600'>
          Build mobile apps with React Native and Flutter.
        </p>
      </div>
      <div>
        <h3 className='text-xl font-semibold text-slate-900 mb-2'>
          🎮 Game Development
        </h3>
        <p className='text-slate-600'>
          Explore Unity and Phaser.js for interactive gaming.
        </p>
      </div>
    </section>
  )
}

export default Features
