import axios from 'axios'
import { API } from '../../../Funcs/AxiosFuncs/APIFunc'
import {
    ADD_BLOCKING_TIME,
    GET_BLOCKING_TIMES,
    DELETE_BLOCKING_TIME,
} from './BlockingTypes'

export const addBlockingTimeAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(`${API}/blocking-times`, Data.body, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
            },
        })

        const payload = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: ADD_BLOCKING_TIME,
            payload,
        })
    } catch (err) {
        console.error('Error adding blocking time:', err)
    }
}

export const getBlockingTimesAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.get(
            `${API}/blocking-times?s=${Data.salonID}`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                },
            }
        )

        const payload = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_BLOCKING_TIMES,
            payload,
        })
    } catch (err) {
        console.error('Error getting blocking times:', err)
    }
}

export const deleteBlockingTimeAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.delete(
            `${API}Salon/${Data.salonID}/Leave/${Data.leaveID}`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                },
            }
        )

        const payload = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: DELETE_BLOCKING_TIME,
            payload,
        })
    } catch (err) {
        console.error('Error deleting blocking time:', err)
    }
}
