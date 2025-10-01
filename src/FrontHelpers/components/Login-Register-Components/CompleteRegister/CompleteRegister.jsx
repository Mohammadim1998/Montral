'use client'
import React from 'react'

import FrontLang from '../../../Funcs/Langs/FrontLang'
import RegisterWrapper from '../RegisterWrapper/RegisterWrapper'

const CompleteRegister = ({ setRegisterStep }) => {
  const lng = FrontLang('login-register')
  const btnContinueHandler = () => {
    setRegisterStep(6)
  }

  return (
    <RegisterWrapper>
      <div className="flex flex-col justify-between md:justify-normal h-[90vh] md:h-full">
        <img
          className='mx-auto w-[245px] h-[210]'
          src='/icon/page/completeRegister.png'
          alt='businessPeople'
        />
        <h3 className='pb-8 text-center s:text-xs sm:text-sm md:text-md lg:text-lg xl:text-xl 2xl:text-2xl text-tertiary leading-9 font-bold'>
          {lng('completeRegister')}
        </h3>
        <img
          className='mx-auto w-[280px] h-[90px]'
          src='/icon/page/business-line.png'
          alt='lineImage'
        />

        <div className='flex justify-center my-8'>
          <button
            onClick={btnContinueHandler}
            className='bg-primary text-mainWhite s:w-28 s:h-7 sm:w-32 sm:h-8 md:w-40 md:h-9 w-52 h-10 rounded-lg s:text-xs sm:text-sm md:text-md text-lg'
          >
            {lng('continueRegister')}
          </button>
        </div>
      </div>
    </RegisterWrapper>
  )
}

export default CompleteRegister
