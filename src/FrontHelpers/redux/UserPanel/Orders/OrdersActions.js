import { API } from '../../../Funcs/AxiosFuncs/APIFunc'
import axios from 'axios'
import {
    ADD_ORDER,
    EDIT_ORDER,
    GET_SALON_CRM_ORDERS,
    GET_SALON_CUSTOMER_ORDERS,
} from './OrdersTypes'

export const addCustomerOrderAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(`${API}Orders`, Data.body, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
                'x-auth-token-server': process.env.NEXT_PUBLIC_APP_ServerToken,
            },
        })

        console.log('step1', data)
        if (data?.message) return
        const body = {
            customerID: Data.body.customerID,
            salonID: Data.body.salonID,
            data,
        }

        dispatch({
            type: ADD_ORDER,
            Payload: body,
        })
        return data
    } catch (error) {
        console.log(error)
    }
}
export const editOrderAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.put(
            `${API}Orders/${Data.orderID}`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )
        console.log("✅ PUT response:", data)

        if (data?.message) return

        await dispatch(getOrdersAction({ salonID: Data.salonID }))
        
        return data
    } catch (error) {
        console.error("❌ error in editOrderAction:", error)
    }
}
export const getOrdersAction = (ReqBody) => async (dispatch) => {
    console.log('🟡 getOrdersAction called with:', ReqBody) // لاگ اولیه
    try {
        const { data } = await axios.get(
            `${API}Salon/${ReqBody.salonID}/Orders`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log('📥 Orders fetched from backend:', data) // این لاگ مهمه

        if (data?.message) return

        dispatch({
            type: GET_SALON_CRM_ORDERS,
            Payload: data,
        })
    } catch (error) {
        console.error('❌ Error fetching orders:', error)
    }
}

export const getCustomerActiveOrdersAction = (ReqBody) => async (dispatch) => {
    // Not Completed*******************
    try {
        const { data } = await axios.get(
            `${API}Salon/${ReqBody.salonID}/Orders/${ReqBody.customerID}/activeOrders`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)
        if (data?.message) return
        const Data = {
            salonID: ReqBody.salonID,
            body: data,
        }

        dispatch({
            type: GET_SALON_CUSTOMER_ORDERS,
            Payload: Data.body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const deleteOrderAction =
    ({ orderID, salonID }) =>
    async (dispatch) => {
        try {
            await axios.delete(`${API}Orders/${orderID}`, {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            })

            dispatch(getOrdersAction({ salonID }))
        } catch (error) {
            console.error('❌ Error deleting order:', error)
        }
    }

export const confirmOrderAction =
    ({ orderID, salonID }) =>
    async (dispatch) => {
        try {
            const { data } = await axios.put(
                `${API}Orders/${orderID}`,
                { status: 'confirmed' },
                {
                    headers: {
                        'x-auth-user-token': localStorage.getItem('Token'),
                        'x-auth-token-server':
                            process.env.NEXT_PUBLIC_APP_ServerToken,
                    },
                }
            )

            if (data?.message) return

            await dispatch(getOrdersAction({ salonID }))

            return data
        } catch (error) {
            console.log(error)
        }
    }
