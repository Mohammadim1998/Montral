import { headers } from 'next/headers'

export default async function ServerReqHandler(req) {
    let body
    try {
        body = await req.json()
    } catch (error) {
        console.log('body not Exist')
    }

    const requestHeaders = req.headers

    const UserData = JSON.parse(requestHeaders.get('UserData'))
    const UserID = UserData ? UserData._id : undefined
    // x-auth-user-token
    const userToken = headers().get('x-auth-token')
    const serverToken = headers().get('x-auth-token-server')
    const lng = headers().get('F-lng')

    return {
        body,
        userToken,
        serverToken,
        UserID,
        lng,
    }
}
