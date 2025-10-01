import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { headers } from 'next/headers'

export async function GET() {
    const requestHeaders = headers()
    const token = requestHeaders.get('x-auth-user-token')

    if (!token) {
        return NextResponse.json(
            { status: false, message: 'No token provided' },
            { status: 401 }
        )
    }

    try {
        const secret = process.env.NEXT_PUBLIC_JWTPrivateKey
        const decoded = jwt.verify(token, secret)

        return NextResponse.json({
            status: true,
            message: 'Token is valid',
            user: decoded,
        })
    } catch (err) {
        return NextResponse.json(
            { status: false, message: 'Invalid or expired token' },
            { status: 401 }
        )
    }
}
