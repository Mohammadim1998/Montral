'use client'
import { BusinessDashboard } from '../../../context/BusinessDashboardProvider'
import { useContext } from 'react'
import Link from 'next/link'
import entryImage from '../../../FrontHelpers/images/clientImages/PNGImages/entry.png'
import ArrowRightSVG from '@src/FrontHelpers/images/dashboardImages/ArrowRightSVG'
import EntryLink from './EntryLink'



export default function Entry() {
  const { isMobile } = useContext(BusinessDashboard)

  return (
    <div className="flex flex-col md:flex-row w-full md:h-screen font-sans">
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-4 md:p-8 bg-white relative">
        <Link
          href="/"
          className="absolute top-4 right-4 flex items-center justify-center text-white bg-primary rounded-lg px-2 py-1 text-sm transition-colors duration-200"
        >
          <ArrowRightSVG fill="#fff" width="25" height="25" />
          {!isMobile && <span className="ml-2">بازگشت</span>}
        </Link>

        <div className="w-[150px] h-[70px] md:w-[200px] md:h-[100px] mt-6 mb-4 md:mb-10 lg:w-[300px] lg:h-[150px]">
          <img
            className="w-full h-full mx-auto"
            src="/icon/logo4.svg"
            alt="logo"
          />
        </div>

        <div className="w-full max-w-sm space-y-6">
          <EntryLink
            href="/"
            title="بیتیفو برای کاربران"
            description="رزرو سالن آرایشگاه نزدیک شما"
          />
          <EntryLink
            href="/business-auth"
            title="بیتیفو برای سالن دار"
            description="مدیریت و رشد کسب و کار شما"
          />
        </div>
      </div>

      <div className="hidden md:flex w-1/2 relative overflow-hidden">
        <img
          src={entryImage.src}
          alt="Beauty professional"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      <div className="md:hidden w-full h-[60vh] overflow-hidden">
        <img
          src={entryImage.src}
          alt="Beauty professional"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}
