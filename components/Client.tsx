import React from 'react'
import { InfiniteMovingCards } from './ui/infinite-moving-cards'
import { companies, testimonials } from '@/data'

const Client = () => {
  return (
    <div className='py-20' id='testimonials'>
      <h1 className='text-4xl font-bold text-center justify-center mb-10 '>
        Kind words from our
        <span className='text-purple'> satisfied ckients</span>
      </h1>
      <div className='flex flex-col items-center max-lg:mt-10'>
        <InfiniteMovingCards 
          items={testimonials}
          direction='right'
          speed='slow'
        />

        <div className='flex flex-wrap justify-center items-center gap-4 md:gap-16 max-lg:mt-10'>
          {companies.map(({id, img, name, nameImg}) => (
            <div key={id} className='flex md:max-w-60 max-w-32 gap-2'>
              <img src={img} alt={img} className='md:w-10 w-5' />
              <img src={nameImg} alt={name} className='md:w-24 w-20' />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Client