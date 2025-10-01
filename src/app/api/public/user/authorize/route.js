import { NextResponse } from 'next/server'
import { ConnectDBHandler } from '../../../../../../instrumentation'
import ServerTokenAuth from '../../../../../serverHelpers/Middlewares/ServerGeneralAuth/Parts/ServerTokenAuth'
import { headers } from 'next/headers'

export async function GET(req, context) {
    await ConnectDBHandler()

    const userToken = headers().get('x-auth-user-token')
    // const serverToken = headers().get('x-auth-token-server')

    const TokenResult = await ServerTokenAuth({
        userToken,
    })

    return NextResponse.json(TokenResult.status)
}
