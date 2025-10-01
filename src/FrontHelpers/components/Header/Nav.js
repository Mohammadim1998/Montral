import React, { useContext, useEffect, useState } from 'react'
import Link from 'next/link'
import Menu from './Menu.js'
import { QueryContext } from '../../../context/QueryParamsProvider.js'

function Nav() {
    const inputData = useContext(QueryContext)
    const { Services, setServices, City, setCity, Alley, setAlley } = inputData

    const submitHandler = (event) => {
        event.preventDefault()
        if (Services.length && !City && !Alley) {
            location.replace(`/fa/${Services}`)
        } else if (Services.length && City.length && !Alley) {
            location.replace(`/fa/${Services}/${City}`)
        } else if (Services.length && City.length && Alley.length) {
            location.replace(`/fa/${Services}/${City}/${Alley}`)
        }
    }
    console.log({ Services, City })

    const [isSalonPage, setisSalonPage] = useState(false)

    useEffect(() => {
        if (
            typeof window !== 'undefined' &&
            location.pathname.includes('/fa/salons/')
        ) {
            setisSalonPage(true)
        } else setisSalonPage(false)
    }, [])

    if (isSalonPage) return null
    else
        return (
            <div className="w-full h-20 py-5 px-10 flex justify-between items-center bg-white lg:px-5">
                <div className="flex justify-center items-center">
                    <div className="w-10 h-10 ml-3 hidden sm:block">
                        <img src="/icon/header/mobileNavIcon.png" />
                    </div>
                    <div className="w-10 h-10 ml-3">
                        <img src="/icon/logo.png" />
                    </div>
                </div>
                <Menu />
                <form
                    className="w-[60%] flex justify-center items-center sm:hidden"
                    onSubmit={submitHandler}
                >
                    <div className="w-1/4 h-9 pr-2 pl-3 py-1 flex gap-3 justify-center items-center mx-2 border border-gray-300 rounded-lg md:gap-1">
                        <img
                            src="/icon/header/search.png"
                            className="w-7 h-7 md:w-5 md:h-5"
                        />
                        <input
                            className="w-full md:text-xs"
                            type="text"
                            placeholder="رزرو خدمات"
                            onChange={(e) => setServices(e.target.value)}
                            name="services"
                            value={Services}
                        />
                    </div>
                    <div className="w-1/4 h-9 pr-2 pl-3 py-1 flex gap-3 justify-center items-center mx-2 border border-gray-300 rounded-lg md:gap-1">
                        <img
                            src="/icon/header/location.png"
                            className="w-7 h-7 md:w-5 md:h-5"
                        />
                        <input
                            className="w-full md:text-xs"
                            type="text"
                            placeholder="لوکیشن"
                            onChange={(e) => setCity(e.target.value)}
                            name="location"
                            value={City}
                        />
                    </div>
                    <div className="w-1/4 h-9 pr-2 pl-3 py-1 flex gap-3 justify-center items-center mx-2 border border-gray-300 rounded-lg md:gap-1">
                        <img
                            src="/icon/header/date.png"
                            className="w-7 h-7 md:w-5 md:h-5"
                        />
                        <input
                            className="w-full md:text-xs"
                            type="text"
                            placeholder="زمان"
                            onChange={(e) => setAlley(e.target.value)}
                            name="date"
                            value={Alley}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-10 h-10 rounded-full bg-primary flex justify-center items-center"
                    >
                        <img src="/icon/Next.svg" className="w-6 h-6" />
                    </button>
                </form>

                <div className="flex h-full justify-between gap-4">
                    <Link
                        href="/login"
                        className="flex justify-between items-center gap-2 md:gap-1"
                    >
                        <span className="md:hidden sm:block">ورود؟ خروج</span>
                        <img src="/icon/Login.svg" className="w-6 h-6" />
                    </Link>
                </div>
            </div>
        )
}

export default Nav
