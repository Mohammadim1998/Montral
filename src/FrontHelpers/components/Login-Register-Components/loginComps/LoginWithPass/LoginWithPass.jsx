import React from 'react'

const LoginWithPass = ({
    sendLoginForm,
    loginForm,
    changLoginFormHandler,
    setLoginType,
    isMobile,
}) => {
    return (
        <>
            <div className="flex gap-x-1 text-[#004096] mt-5 justify-center">
                <strong className="text-center">ورود</strong>
                <span>|</span>
                <strong className="text-center">ثبت نام</strong>
            </div>

            <input
                name="PhoneNumber"
                value={loginForm.PhoneNumber}
                onChange={(e) => changLoginFormHandler(e)}
                placeholder="شماره تماس خود را وارد کنید"
                type="text"
                className="bg-transparent w-full h-[40px] mt-5 px-3 border-[1px] border-gray-300 rounded-[12px] placeholder:text-gray-400 placeholder:text-[12px]"
            />

            <input
                name="password"
                value={loginForm.password}
                onChange={(e) => changLoginFormHandler(e)}
                placeholder="پسوورد خود را وارد کنید"
                type="password"
                className="bg-transparent w-full h-[40px] mt-5 px-3 border-[1px] border-gray-300 rounded-[12px] placeholder:text-gray-400 placeholder:text-[12px]"
            />

            <div
                className="w-full py-3 flex justify-between items-center"

            >
                <p className='text-[15px] cursor-pointer  text-[#FC5555] font-normal'>فراموشی کلمه عبور</p>
                <p onClick={() => setLoginType('withOTP')} className='text-[15px] cursor-pointer  font-normal'>ورود با رمز یکبار مصرف</p>
            </div>
            <div className="mt-6 w-full">
                <button className="w-full h-[40px] bg-primaryLess text-[#2E303B] rounded-[12px]">
                    تایید
                </button>
            </div>
        </>
    )
}

export default LoginWithPass
