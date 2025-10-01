import { useContext } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import { useRouter } from 'next/navigation'

const LogoutDashboard = () => {
    const { isMobile } = useContext(BusinessDashboard)
    const router = useRouter()
    const handleLogout = () => {
        router.push('/fa/business-auth')
    }
    return (
        <div
            className={`absolute ${isMobile ? 'w-full top-[22%]' : 'w-[80%] right-[18%] top-[15%]'} `}
        >
            <button
                onClick={handleLogout}
                className="w-[100px] h-10 mx-auto bg-red text-white px-6 rounded-[10px]"
            >
                خروج
            </button>
        </div>
    )
}

export default LogoutDashboard
