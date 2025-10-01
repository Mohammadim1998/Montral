import {
    ADD_ORDER,
    EDIT_ORDER,
    GET_SALON_CRM_ORDERS,
    GET_SALON_CUSTOMER_ORDERS,
} from './OrdersTypes'

export const CrmOrdersReducer = (
    state = { Orders: [], CustomerOrders: [], message: '' },
    action
) => {
    switch (action.type) {
        case GET_SALON_CRM_ORDERS:
            return {
                ...state,
                Orders: action.Payload,
            }

        case EDIT_ORDER:
            return {
                ...state,
                Orders: state.Orders.map((order) =>
                    order._id === action.Payload.data._id
                        ? { ...order, status: action.Payload.data.status }
                        : order
                ),
            }

        case GET_SALON_CUSTOMER_ORDERS:
            return {
                ...state,
                CustomerOrders: action.Payload,
            }

        case ADD_ORDER:
            const isExist = state.Orders.find(
                (item) => item._id === action.Payload.data._id
            )

            if (isExist) return state

            return {
                ...state,
                Orders: [...state.Orders, action.Payload.data],
            }

        default:
            return state
    }
}
