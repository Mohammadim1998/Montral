'use client'

import './globals.css'
import QueryParamsProvider from '../../context/QueryParamsProvider'
import { Provider } from 'react-redux'
import Nav from '../../FrontHelpers/components/Header/Nav'
import Footer from '../../FrontHelpers/components/Footer/Footer'
import store from '../../FrontHelpers/redux/store'
import { usePathname, useParams, useRouter } from 'next/navigation'
// import { useParams } from 'next/navigation'
import PagesNoHeader from '../../FrontHelpers/Funcs/StaticDatas/PagesNoHeader'
import PagesNoFooter from '../../FrontHelpers/Funcs/StaticDatas/PagesNoFooter'
import { ToastContainer } from 'react-toastify'
import { checkTokenValidity } from '../_lib/auth'
import { protectedRoutes } from '../utils/protectedRoutes'
import 'react-toastify/dist/ReactToastify.css'

import GoogleTagManagerComponent from '../../FrontHelpers/components/Public/GTM/GoogleTagManagerComponent'

// const inter = Inter({ subsets: ['latin'] })

import { dir } from 'i18next'
import BusinessDashboardProvider from '../../context/BusinessDashboardProvider'
import { useEffect } from 'react'

function RootLayout({ children }) {
    const params = useParams()
    const lng = params.lng
    const pathname = usePathname()
    const router = useRouter()
    const CheckPathName = () => {
        // const pathname = usePathname()

        const NoHeaderCondition = PagesNoHeader().includes(pathname)
        const NoFooterCondition = PagesNoFooter().includes(pathname)

        return {
            header: NoHeaderCondition,
            footer: NoFooterCondition,
        }
    }
    useEffect(() => {
        const validate = async () => {
            const needsAuth = protectedRoutes.some((route) =>
                pathname.startsWith(route)
            )

            if (needsAuth) {
                const isValid = await checkTokenValidity()
                if (!isValid) {
                    router.replace('/fa/login')
                }
            }
        }

        validate()
    }, [pathname])

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker
                .register('/sw.js')
                .then((reg) => console.log('SW registered:', reg))
                .catch((err) => console.log('SW registration failed:', err))
        })
    }

    return (
        <html lang={lng} dir={dir(lng)}>
            <head>
                <title>Biitifo</title>
                <meta
                    name="description"
                    content="Learn more about our website and services."
                />

                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#ffffff" />
                <link rel="apple-touch-icon" href="/fav.png" />
            </head>

            <body>
                <Provider store={store}>
                    <BusinessDashboardProvider>
                        <QueryParamsProvider>
                            {CheckPathName().header ? null : <Nav />}
                            {children}
                            {CheckPathName().footer ? null : <Footer />}
                        </QueryParamsProvider>
                    </BusinessDashboardProvider>
                </Provider>
                <GoogleTagManagerComponent gtmId="GTM-M78NXZDN" />
                <ToastContainer />
            </body>
        </html>
    )
}

export default RootLayout
