import jwt from 'jsonwebtoken'

export default async function ServerTokenAuth({
    userToken,
    serverToken,
    pathname,
}) {
    if (userToken) {
        try {
            const decoded = jwt.decode(userToken)
            if (decoded._id) return { status: true, userData: decoded }
        } catch (ex) {
            console.error(ex)
            return {
                status: false,
                message: 'Invalid user token.',
            }
        }
    }

    // free addresss
    if (pathname === '/api/verify') {
        return { status: true }
    }

    const GuestCondition1 = pathname.startsWith('/api/public')
    const GuestCondition = GuestCondition1

    const downloadCondition =
        pathname === '/customers_sample.csv' || pathname === '/api/download'
    if (downloadCondition) {
        return { status: true }
    }

    if (!userToken && serverToken && GuestCondition) {
        if (serverToken === process.env.NEXT_PUBLIC_APP_ServerToken) {
            return { status: true }
        } else {
            return {
                status: false,
                message: 'Invalid server token.',
            }
        }
    } else {
        return {
            status: false,
            message: 'Token not entered.',
        }
    }
}