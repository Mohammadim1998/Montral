'use client'
import React from 'react'
import { useRouter } from 'next/navigation'

import FrontLang from '../../../Funcs/Langs/FrontLang'
import axios from 'axios'

const RegisterCongrats = () => {
    const lng = FrontLang('login-register')
    const router = useRouter()
    const checkToken = async () => {
        const token = localStorage.getItem('Token')
        if (!token) return

        try {
            const res = await axios.get('/api/auth/validate-token/', {
                headers: {
                    'x-auth-user-token': token,
                },
            })

            if (res.data.status === true) {
                router.push('/fa/business-dashboard')
            } else {
                localStorage.removeItem('Token')
            }
        } catch (err) {
            console.error('خطا در بررسی توکن:', err)
            localStorage.removeItem('Token')
        }
    }

  
    return (
   
            <div className="flex max-h-[70px] items-center justify-center pb-[54px] mt-10 md:mt-7 bg-black opacity-50 w-full h-screen">
                <button
                    onClick={checkToken}
                    className="bg-primary text-mainWhite w-[242px] h-[63px] rounded-lg  text-2xl"
                >
                    برو به دشبورد
                </button>
            </div>
        
    )
}

export default RegisterCongrats
