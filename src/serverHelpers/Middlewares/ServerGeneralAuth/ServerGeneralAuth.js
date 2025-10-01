import { headers } from 'next/headers'
import ServerTokenAuth from './Parts/ServerTokenAuth'

export default async function ServerGeneralAuth({ pathname }) {
    const userToken = headers().get('x-auth-user-token')
    const serverToken = headers().get('x-auth-token-server')

    const TokenResult = await ServerTokenAuth({
        userToken,
        serverToken,
        pathname,
    })
    if (!TokenResult?.status) return TokenResult

    const CallBack = {
        status: true,
    }

    if (TokenResult.userData) CallBack.userData = TokenResult.userData
    return CallBack
}
