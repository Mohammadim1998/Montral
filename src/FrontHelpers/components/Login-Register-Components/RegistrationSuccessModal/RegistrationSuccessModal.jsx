import { useEffect } from 'react'

export default function RegistrationSuccessModal({
    onClose,
    checkToken,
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
        <div className="fixed top-0 left-0 min-h-screen min-w-full z-50 bg-black/50 flex items-center justify-center">
            <div className="bg-white rounded-xl p-6 shadow-lg w-[90%] md:w-[331px] h-[172px] text-center relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                    <div className="w-16 h-16 bg-[#13C39C] border-[3px] border-[#25FFAE] rounded-full flex items-center justify-center">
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

                <h2 className="text-lg md:text-xl font-semibold mb-4 text-[#7C8691] mt-8">
                    ثبت نام تکمیل شد
                </h2>
                <button
                    onClick={checkToken}
                    disabled={loading}
                    className="bg-[#13C39C] text-lg md:text-xl text-white rounded-md px-4 py-2 w-full transition flex items-center justify-center gap-2"
                >
                    {loading && (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    )}
                    {loading ? 'در حال ورود به داشبورد' : 'ورود به داشبورد'}
                </button>
            </div>
        </div>
    )
}
