import React from 'react'
import Stacks from './Stacks'

const Tech = () => {
  return (
    <>
    <section className='mx-auto flex items-center max-w-6xl gap-8 flex-col px-4 pb-12 md:gap-10 md:h-screen'>
        <h1 className='text-3xl md:text-5xl'>The <span className='bg-[#163435] px-2 font-bold text-white'>Tech</span> <span className='font-bold'>that</span> matters.</h1>
        <p className="text-center md:w-[52%] text-base md:text-xl">Unleash Your Potential with our Powerful Tech Stack: Harnessing the Latest Frameworks and Technologies for Digital Excellence</p>
        <Stacks />
    </section>
    </>
  )
}

export default Tech