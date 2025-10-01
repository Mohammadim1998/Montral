import axios from 'axios'
import { GET_SALON_CUSTOMER } from './CrmTypes'
import { API } from '../../../Funcs/AxiosFuncs/APIFunc'
export const getOneCustomer = (Data) => async (dispatch) => {
    console.log(Data.customerID)
    try {
        const { data } = await axios.get(
            `${API}Salon/${Data.salonID}/CRM/Customer/${Data.customerID}`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                },
            }
        )

        console.log(data)

        const body = {
            data,
        }

        dispatch({
            type: GET_SALON_CUSTOMER,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
