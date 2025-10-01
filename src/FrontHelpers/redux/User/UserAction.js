import { API } from '../../Funcs/AxiosFuncs/APIFunc'
import '../../../../src/app/[lng]/globals.css'
import axios from 'axios'
import {
    CLEAR_ALL_UPLOAD_REDUX,
    MULTI_UPLOAD_FILE,
    SINGLE_UPLOAD_FILE,
    USER_BUSINESS_REGISTERED,
    USER_LOGIN,
    USER_REGISTERED,
} from './UserTypes'
import { toast } from 'react-toastify'
import i18next from 'i18next'
import ErrorHandler from '../../Funcs/AxiosFuncs/ErrorHandler'

const currentLng = i18next.language
export const UserRegisterAction = (Data) => async (dispatch) => {
    try {
        toast(i18next.t('onSendingReq'), {
            className:
                'text-sm p-2 w-[90vw] max-w-[350px] md:w-auto md:max-w-md',
        })

        const { data } = await axios.post(
            `${API}public/user/register`,
            Data.body,
            {
                headers: {
                    'x-auth-token': undefined,
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        console.log('✅ پاسخ ثبت‌نام:', data)
       if (data.token) {
           const session = {
                token: data.token,
                userID: data.userID,
                role: data.role,
                status: data.status,
                accessLevel: data.accessLevel,
                name: data.name || '',
            }
            localStorage.setItem(`session_${data.userID}`, JSON.stringify(session));
            localStorage.setItem('activeUser', data.userID);
            localStorage.setItem('Token', data.token);
            localStorage.setItem('userID', data.userID);
            if (data.role) localStorage.setItem('role', data.role);
            if (data.status) localStorage.setItem('status', data.status);
            if (data.accessLevel) localStorage.setItem('accessLevel', data.accessLevel);

        //    if (window.location.hostname !== 'localhost') {
        //         window.location.reload();
        //     }
           
        }
        dispatch({
            type: USER_REGISTERED,
            Payload: data,
        })

      

        return data 
    } catch (err) {
        console.log(err)

        const ErrTvar = ErrorHandler(err)
        console.error('Error:', ErrTvar)
        return null
    }
}


export const UserBusinessRegisterAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}public/user/register/business`,
            Data.body,
            {
                headers: {
                    'x-auth-token': undefined,
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        console.log(data)

        dispatch({
            type: USER_BUSINESS_REGISTERED,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
        const ErrTvar = ErrorHandler(err)
        if (ErrTvar) toast.error(i18next.t(ErrTvar))
    }
}
// export const editUserDataWithAddSalonAction = (Data) => async (dispatch) => {
//     try {
//         toast(i18next.t('onSendingReq'))
//         const userID = localStorage.getItem('userID')
//         const { data } = await axios.put(
//             `${API}${userID}/editUserDataWithAddSalon`,
//             Data.body,
//             {
//                 headers: {
//                     'x-auth-user-token': localStorage.getItem('Token'),
//                     'x-auth-token-server':
//                         process.env.NEXT_PUBLIC_APP_ServerToken,
//                     'F-lng': currentLng,
//                 },
//             }
//         )

//         // console.log(data)

//         if (data.Status) window.location.replace('/login')
//     } catch (err) {
//         console.log(err)
//         const ErrTvar = ErrorHandler(err)
//         if (ErrTvar) toast.error(i18next.t(ErrTvar))
//     }
// }
export const editUserDataWithAddSalonAction = (Data) => async (dispatch) => {
    try {
        toast(i18next.t('onSendingReq'))

        const userID = localStorage.getItem('userID')

        const { data } = await axios.put(
            `${API}${userID}/editUserDataWithAddSalon`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        return data
    } catch (err) {
        console.log(err)
        const ErrTvar = ErrorHandler(err)
        if (ErrTvar) toast.error(i18next.t(ErrTvar))
        return null
    }
}

export const UserLoginAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}public/user/login`,
            Data.body,
            {
                headers: {
                    'x-auth-token': undefined,
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        console.log(data)

        dispatch({
            type: USER_LOGIN,
            Payload: data,
        })
    } catch (err) {
        console.log('vayyyyyy', err)
        console.log(err.response.data.message)

        if (err.response && err.response.data.message)
            toast.error(i18next.t(err.data.message))
        else if (err.message) toast.error(i18next.t(err.message))
    }
}
export const UserLoginWithOtpAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}public/user/login/phoneOTP`,
            Data.body,
            {
                headers: {
                    'x-auth-token': undefined,
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        console.log('✅ Login Data:', data)

        if (data.token) {
            const session = {
                token: data.token,
                userID: data.userID,
                role: data.role,
                status: data.status,
                accessLevel: data.accessLevel,
                name: data.name || '',
            }

            // ✅ New system
            localStorage.setItem(
                `session_${data.userID}`,
                JSON.stringify(session)
            )
            localStorage.setItem('activeUser', data.userID)

            // 🟠 Legacy keys (برای اینکه بقیه پروژه بهم نریزه)
            localStorage.setItem('Token', data.token)
            localStorage.setItem('userID', data.userID)
            if (data.role) localStorage.setItem('role', data.role)
            if (data.status) localStorage.setItem('status', data.status)
            if (data.accessLevel)
                localStorage.setItem('accessLevel', data.accessLevel)
        }

        dispatch({
            type: USER_LOGIN,
            Payload: data,
        })

        return data
    } catch (err) {
        console.error('❌ Login OTP Error:', err)
        if (err.response?.data?.message) {
            toast.error(i18next.t(err.response.data.message))
        } else if (err.message) {
            toast.error(i18next.t(err.message))
        }
        throw err
    }
}

export const GoogleLoginRegisterOAuthAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}public/user/googleLogin`,
            Data,
            {
                headers: {
                    'x-auth-token': undefined,
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        console.log(data)
        if (data.token) {
            localStorage.setItem('Token', data.token)
            location.replace('/fa/business-dashboard')
        }
        dispatch({
            type: USER_LOGIN,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
        console.log(err.response.data.message)

        if (err.response && err.response.data.message)
            toast.error(i18next.t(err.data.message))
        else if (err.message) toast.error(i18next.t(err.message))
    }
}
export const UserRegisterOTPAction = (Data) => async (dispatch) => {
    try {
        toast(i18next.t('onSendingReq'))
        const { data } = await axios.post(
            `${API}public/user/registerOTP`,
            Data.body,
            {
                headers: {
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )
        return true
    } catch (err) {
        const ErrTvar = ErrorHandler(err)
        if (ErrTvar) toast.error(i18next.t(ErrTvar))
        throw err
    }
}
export const UserLoginOTPAction = (Data) => async (dispatch) => {
    try {
        toast(i18next.t('onSendingReq'))
        const { data } = await axios.post(
            `${API}public/user/loginOTP`,
            Data.body,
            {
                headers: {
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        localStorage.setItem('authToken', data.token)
        localStorage.setItem('role', data.role)
        localStorage.setItem('accessLevel', data.accessLevel)
        localStorage.setItem('status', data.status)

        return data
    } catch (err) {
        const ErrTvar = ErrorHandler(err)
        if (ErrTvar) toast.error(i18next.t(ErrTvar))
        throw err
    }
}

// export const UserGusetOTPAction = (Data) => async (dispatch) => {
//     try {
//         toast(i18next.t('onSendingReq'), {
//             className: 'text-sm p-2 w-[90vw] max-w-sm md:w-auto',
//         })

//         const { data } = await axios.post(
//             `${API}public/user/gusetOTP`,
//             Data.body,
//             {
//                 headers: {
//                     'x-auth-token': undefined,
//                     'x-auth-token-server':
//                         process.env.NEXT_PUBLIC_APP_ServerToken,
//                     'F-lng': currentLng,
//                 },
//             }
//         )

//         console.log(data)

//         return true
//     } catch (err) {
//         console.log(err)
//         const ErrTvar = ErrorHandler(err)
//         if (ErrTvar)
//             toast.error(i18next.t(ErrTvar), {
//                 className: 'text-sm p-2 w-[90vw] max-w-sm md:w-auto',
//             })

//         throw err
//     }
// }

export const UserMultiUploadAction = (Data) => async (dispatch) => {
    try {
        toast(i18next.t('onSendingReq'))
        const { data } = await axios.post(
            `${API}public/Upload/Multi`,
            Data.body,
            {
                headers: {
                    'x-auth-token': undefined,
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        console.log(data)

        dispatch({
            type: MULTI_UPLOAD_FILE,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
        const ErrTvar = ErrorHandler(err)
        if (ErrTvar) toast.error(i18next.t(ErrTvar))
    }
}

export const UserSingleUploadAction = (Data) => async (dispatch) => {
    // console.log(Data)

    try {
        toast(i18next.t('onSendingReq'))

        const { data } = await axios.post(
            `${API}public/Upload/Single`,
            Data.body,
            {
                headers: {
                    'x-auth-token': undefined,
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                    'F-lng': currentLng,
                },
            }
        )

        console.log(data)

        dispatch({
            type: SINGLE_UPLOAD_FILE,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
        const ErrTvar = ErrorHandler(err)
        if (ErrTvar) toast.error(i18next.t(ErrTvar))
    }
}
export const ClearAllUploadsRedux = (Data) => async (dispatch) => {
    try {
        dispatch({
            type: CLEAR_ALL_UPLOAD_REDUX,
            Payload: undefined,
        })
    } catch (err) {
        console.log(err)
        if (err.message) toast.error(i18next.t(err.message))
    }
}
