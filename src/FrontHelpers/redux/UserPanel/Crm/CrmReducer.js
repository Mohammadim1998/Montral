import { GET_SALON_CUSTOMER } from './CrmTypes'

export const CrmReducer = (
    state = {
        Customers: [],
        Crm: [],
    },
    action
) => {
    switch (action.type) {
        case GET_SALON_CUSTOMER:
            const data = action.Payload.data
            return {
                ...state,
                Crm: data,
            }
        default:
            return state
    }
}
