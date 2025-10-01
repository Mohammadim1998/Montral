import GoogleLoginRegisterComp from '../../../Public/GoogleLoginCompo/GoogleLoginRegisterComp'

const LoginWrapper = ({ children, isMobile, sendLoginForm }) => {
    return (
        <form
            onSubmit={sendLoginForm}
            className={`${isMobile ? 's:w-[80%] s:mx-[10%] my-[5%] sm:w-[60%] md:w-[50%] sm:mx-[20%] md:mx-[25%]' : 'lg:w-[35%] xl:w-[30%] 2xl:w-[25%] ml-[50px] my-[4%]'} z-50 px-[24px] py-5  fixed flex flex-col rounded-xl bg-[#FFFFFFD4] pt-[10px]`}
        >
            <img
                className="w-[200px] h-[130px] mx-auto"
                src="/icon/logo-login.svg"
                alt="logo"
            />
            {children}
            <div className="w-full flex gap-1 items-center justify-center mt-5 ">
                <div className="h-[1px] w-[33%] bg-[#2E303B]"></div>
                <p className="text-[12px]">با ورود از طریق</p>
                <div className="h-[1px] w-[33%] bg-[#2E303B]"></div>
            </div>
            <div className="w-full flex gap-3 items-center justify-center mt-5 [&>div]:!w-[80%] ">
                {/* <img src="/icon/google.svg" alt="google" /> */}
                <GoogleLoginRegisterComp />

                <img src="/icon/facebook.svg" alt="facebook" />
                <img src="/icon/linkedin.svg" alt="linkedin" />
            </div>
        </form>
    )
}

export default LoginWrapper
