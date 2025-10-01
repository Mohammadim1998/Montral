// components/GoogleTagManager.js
import { useEffect } from 'react'
import { GoogleTagManager } from '@next/third-parties/google'

const GoogleTagManagerComponent = ({ gtmId }) => {
    useEffect(() => {
        const script = document.createElement('script')
        script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`
        script.async = true
        document.head.appendChild(script)

        return () => {
            document.head.removeChild(script)
        }
    }, [gtmId])

    return (
        <noscript>
            <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
                height="0"
                width="0"
                style={{ display: 'none', visibility: 'hidden' }}
            ></iframe>
        </noscript>
    )
}

export default GoogleTagManagerComponent
