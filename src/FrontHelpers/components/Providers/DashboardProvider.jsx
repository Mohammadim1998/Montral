'use client'

import { Provider } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import { usePathname } from 'next/navigation'
import BusinessDashboardProvider from '@src/context/BusinessDashboardProvider'
import QueryParamsProvider from '@src/context/QueryParamsProvider'
import Nav from '../Header/Nav'
import GoogleTagManagerComponent from '../Public/GTM/GoogleTagManagerComponent'
import PagesNoHeader from '@src/FrontHelpers/Funcs/StaticDatas/PagesNoHeader'
import PagesNoFooter from '@src/FrontHelpers/Funcs/StaticDatas/PagesNoFooter'
import store from '@src/FrontHelpers/redux/store'
import MockDataProvider from '@src/context/MockDataProvider'
import 'react-toastify/dist/ReactToastify.css'
import Footer from '../Footer/Footer'

export default function DashboardProvider({ children }) {
    const pathname = usePathname()

    const noHeader = PagesNoHeader().includes(pathname)
    const noFooter = PagesNoFooter().includes(pathname)

    return (
        <Provider store={store}>
            <BusinessDashboardProvider>
                <MockDataProvider>
                    <QueryParamsProvider>
                        {!noHeader && <Nav />}
                        {children}
                        {!noFooter && <Footer />}
                    </QueryParamsProvider>
                </MockDataProvider>
            </BusinessDashboardProvider>
            <GoogleTagManagerComponent gtmId="GTM-M78NXZDN" />
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={true}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </Provider>
    )
}
