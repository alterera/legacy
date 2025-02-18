import React from 'react'
import FlowingMenu from '@/components/ui/flowing-menu';

const demoItems = [
    { link: '#', text: 'Technology & Software', image: 'https://picsum.photos/600/400?random=1' },
    { link: '#', text: 'Transportation', image: 'https://picsum.photos/600/400?random=4' },
    { link: '#', text: 'Healthcare', image: 'https://picsum.photos/600/400?random=2' },
    { link: '#', text: 'Education', image: 'https://picsum.photos/600/400?random=3' },
];

const Industries = () => {
  return (
    <section className='px-6 py-10 md:py-14 md:px-16 bg-black'>
        <div className='flex flex-col md:flex-row text-white w-full mb-10 md:mb-24 gap-5'>
            <h1 className='text-3xl md:text-4xl md:w-1/2'>Why you should partner with Alterera</h1>
            <p className='md:text-end md:w-1/2 text-md md:text-lg font-light'>Partner with us to benefit from our extensive industry expertise, innovative solutions, and customer-focused approach. Together, we&apos;ll help your business achieve its goals and flourish in a competitive market.</p>
        </div>
        <div className='md:px-16'>
        <h1 className='text-2xl md:text-4xl font-bold md:w-1/2 text-white mb-5'>Industries we server</h1>
        <FlowingMenu items={demoItems} />
        </div>
    </section>
  )
}

export default Industries