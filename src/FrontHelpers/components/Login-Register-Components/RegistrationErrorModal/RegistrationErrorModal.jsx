import { useEffect } from 'react'

export default function RegistrationErrorModal({
    message,
    onClose,
    handleForwardCode,
    loading,
}) {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose()
        }
        document.addEventListener('keydown', handleEsc)
        return () => document.removeEventListener('keydown', handleEsc)
    }, [onClose])

    return (
       <div>
         <div className="fixed top-0 left-0 min-h-screen min-w-full z-50 bg-black/50 flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-lg w-[90%] md:w-[331px] h-[172px] text-center relative ">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                    <div className="w-16 h-16 bg-[#FB4B4B] border-[3px] border-[#F6BDBD] rounded-full flex items-center justify-center">
                        <svg
                            className="w-8 h-8 text-white"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>
                </div>

                <h2 className="text-lg md:text-xl font-semibold mb-4 text-[#7C8691] mt-10">
                    {message || 'خطا رخ داده است.'}{' '}
                </h2>
                <div
                    // onClick={checkToken}
                    disabled={loading}
                    className="absolute bottom-0 left-0 z-[50] bg-[#F1F5F8] text-lg md:text-xl text-[#F93C65] w-full h-[64px] rounded-b-xl flex items-center justify-center gap-2"
                >
                    {/* {loading && ( */}
                    <p
                        onClick={handleForwardCode}
                        className=" cursor-pointer text-[14px]"
                    >
                        تلاش مجدد
                    </p>
                    {/* )} */}
                    {/* {loading ? 'در حال ارسال مجدد کد' : 'تلاش مجدد'} */}
                </div>
            </div>
        </div>
       </div>
    )
}
