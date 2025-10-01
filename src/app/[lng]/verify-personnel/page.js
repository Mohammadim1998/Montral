'use client'
import React, { useContext, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import axios from 'axios'
import { toast } from 'react-toastify'
import { API } from '@src/FrontHelpers/Funcs/AxiosFuncs/APIFunc'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

export default function Page() {
    const { updateUser } = useContext(BusinessDashboard)
    const searchParams = useSearchParams()
    const router = useRouter()
    const personnelId = searchParams.get('personnelId')
    const token = searchParams.get('token')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleVerify = async () => {
        console.log('params =>', { personnelId, token })
        if (!personnelId || !token) {
            setError('اطلاعات لینک ناقص است')
            return
        }
        setLoading(true)
        setError('')
        try {
            const res = await axios.post(
                `${API}verify`,
                { personnelId, token },
                { headers: { 'Content-Type': 'application/json' } }
            )

            toast.success(res.data.message || 'حساب کاربری تأیید شد')

            localStorage.setItem('activeUser', res.data.userId)
            localStorage.setItem(
                `session_${res.data.userId}`,
                JSON.stringify({
                    role: res.data.role,
                    accessLevel: res.data.accessLevel,
                    status: 'verified',
                    token: res.data.token, 
                })
            )
            localStorage.setItem('role', res.data.role)
            localStorage.setItem('accessLevel', res.data.accessLevel)
            localStorage.setItem('status', 'verified')

           
            updateUser({
                role: res.data.role,
                accessLevel: res.data.accessLevel,
                token: res.data.token,
                userID: res.data.userId,
                status: 'verified',
            })
            router.push('/business-dashboard')
        } catch (err) {
            const errMsg = err.response?.data?.message || 'خطا در تأیید پرسنل'
            setError(errMsg)
            toast.error(errMsg)
            console.log('🥗❤️', errMsg)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#F0F4F9]">
            <div className="flex flex-col items-center space-y-6">
                <img
                    src="/icon/logo4.svg"
                    alt="logo"
                    className="w-[150px] h-[70px]"
                />
                <div className="bg-white p-4 rounded-[15px] shadow w-[90%] sm:w-full md:w-[460px] text-center text-[#53565D]">
                    <p>برای تایید حساب کاربری روی دکمه زیر کلیک کنید</p>
                    <button
                        onClick={handleVerify}
                        disabled={loading}
                        className="w-full bg-primary text-white py-2 rounded-[10px] text-xs md:text-sm h-[40px] md:h-[50px] my-4"
                    >
                        {loading ? 'در حال بررسی...' : 'تایید'}
                    </button>
                </div>
            </div>
        </div>
    )
}
