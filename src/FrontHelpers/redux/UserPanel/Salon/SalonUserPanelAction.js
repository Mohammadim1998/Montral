import { API } from '../../../Funcs/AxiosFuncs/APIFunc'
import i18next from 'i18next'
import axios from 'axios'
import {
    EDIT_SALON,
    GET_SALON_CRM,
    GET_SALON_CRM_ORDERS,
    GET_SALON_SERVICES,
    GET_SALON_SPECIALISTS,
    ADD_SALON_LEAVES,
    USER_ADD_SALON,
    EDIT_SPECIAL_LIST_MEMBER,
    ADD_SPECIAL_MEMBER_LEAVES,
    GET_SALON_CATEGORIES,
    GET_USER_SALONS,
    GET_USER_SALON,
    GET_SALON_BY_SERVICES,
    ADD_SALON_BRANCH,
    GET_SALON_BRANCH,
    CHANGE_SPECIALIST_WORK_STATUS,
    ADD_SALON_PROFILE,
    DELETE_SALON_PROFILE,
    GET_SALON_PROFILES,
    ONCLICK_TIME_SLOT,
} from './SalonUserPanelTypes'
import { CHANGE_ON_SELECTING_DATE } from '../../User/UserTypes'
import { toast } from 'react-toastify'

export const AddSalonInPanelAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(`${API}Salon/Add`, Data.body, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
                'x-auth-token-server': undefined,
            },
        })

        console.log(data)

        dispatch({
            type: USER_ADD_SALON,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
    }
}
export const getUserSalons = () => async (dispatch) => {
    try {
        const { data } = await axios.get(`${API}Salon/userSalons`, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
                'x-auth-token-server': undefined,
            },
        })

        console.log(data)

        dispatch({
            type: GET_USER_SALONS,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
    }
}
export const getUserSalon = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.get(`${API}Salon/${Data.salonID}`, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
                'x-auth-token-server': undefined,
            },
        })

        console.log(data)

        dispatch({
            type: GET_USER_SALON,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
    }
}

export const businessSalonAutenticateAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}Salon/businessAutenticate/${Data.SalonID}`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        dispatch({
            type: EDIT_SALON,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
    }
}
export const ChangeSalonBasicDataAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.put(
            `${API}Salon/BasicData/${Data.SalonID}`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        dispatch({
            type: EDIT_SALON,
            Payload: data,
        })
    } catch (err) {
        console.log(err)
    }
}

export const AddSalonServiceAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}Salon/${Data.salonID}/Service`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        const Body = {
            SalonID: Data.salonID,
            data: data,
        }

        dispatch({
            type: GET_SALON_SERVICES,
            Payload: Body,
        })
    } catch (err) {
        console.log(err)
    }
}
export const getSalonServicesAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.get(
            `${API}Salon/${Data.salonID}/Service`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        const Body = {
            SalonID: Data.salonID,
            data: data,
        }

        dispatch({
            type: GET_SALON_SERVICES,
            Payload: Body,
        })
    } catch (err) {
        console.log(err)
    }
}
export const EditSalonServiceAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.put(
            `${API}Salon/${Data.SalonID}/Service`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log('EditSalonServiceAction', data)

        const Body = {
            SalonID: Data.SalonID,
            data: data,
        }

        dispatch({
            type: GET_SALON_SERVICES,
            Payload: Body,
        })
    } catch (err) {
        console.log(err)
    }
}
export const DeleteSalonServiceAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.delete(
            `${API}Salon/${Data.SalonID}/Service/${Data.ServiceID}`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
                data: Data.body,
            }
        )

        console.log(data)

        const Body = {
            SalonID: Data.SalonID,
            data: data,
        }

        dispatch({
            type: GET_SALON_SERVICES,
            Payload: Body,
        })
    } catch (err) {
        console.log(err)
    }
}

export const getSalonCRM = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.get(`${API}Salon/${Data.salonID}/CRM`, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
                'x-auth-token-server': process.env.NEXT_PUBLIC_APP_ServerToken,
            },
        })

        console.log(data)

        const body = {
            SalonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_CRM,
            Payload: body,
        })
    } catch (err) {
        console.log(err)
    }
}

export const salonAddCustomerAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}Salon/${Data.salonID}/CRM/Customer`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        const body = {
            SalonID: Data.salonID,
            data: data.message.CRM,
        }

        dispatch({
            type: GET_SALON_CRM,
            Payload: body,
        })
    } catch (err) {
        console.log(err)
    }
}
export const salonDeleteCustomerAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.delete(
            `${API}Salon/${Data.salonID}/CRM/Customer/${Data.customerID}`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        const body = {
            SalonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_CRM,
            Payload: body,
        })
    } catch (err) {
        console.log(err)
    }
}
export const salonDeleteSomeCustomersAction = (Data) => async (dispatch) => {
    console.log(Data)
    try {
        const { data } = await axios.delete(
            `${API}Salon/${Data.salonID}/CRM/Customer`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
                data: Data.body,
            }
        )
        console.log('we are here!')
        console.log(localStorage.getItem('Token'))
        console.log(data)

        const body = {
            SalonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_CRM,
            Payload: body,
        })
    } catch (err) {
        console.log(err)
    }
}
export const salonEditCustomerAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.put(
            `${API}Salon/${Data.salonID}/CRM/Customer/${Data.userID}`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        const body = {
            SalonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_CRM,
            Payload: body,
        })
    } catch (err) {
        console.log(err)
    }
}

export const getSalonCustomers = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.get(
            `${API}Salon/${Data.SalonID}/CRM/Customer`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        const body = {
            SalonID: Data.SalonID,
            data,
        }

        dispatch({
            type: GET_SALON_CRM,
            Payload: body,
        })
    } catch (err) {
        console.log(err)
    }
}

export const salonAddSpecialist = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}Salon/${Data.salonID}/Specialists`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        const body = {
            SalonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_SPECIALISTS,
            Payload: body,
        })
        
        return { success: true, data }
    } catch (error) {
        const errorMessage =
            error?.response?.data?.message || 'خطا در ثبت متخصص'
        toast.error(errorMessage)
        console.error('❌ Add Specialist Error:', error)
        
        throw error 
    }
}
export const getSalonSpecialist = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.get(
            `${API}Salon/${Data.salonID}/Specialists`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server': undefined,
                },
            }
        )

        console.log(data)

        const body = {
            SalonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_SPECIALISTS,
            Payload: body,
        })
    } catch (err) {
        console.log(err)
    }
}

export const addSpecialListLeaves = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}Salon/${Data.salonID}/Specialists/${Data.specialistID}/Leave`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)

        const body = {
            SalonID: Data.salonID,
            data,
        }

        dispatch({
            type: ADD_SPECIAL_MEMBER_LEAVES,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const editSpecialListMember = (Data) => async (dispatch) => {
    console.log(Data.specialistID)
    const currentLng = i18next.language
    try {
        const { data } = await axios.put(
            `${API}Salon/${Data.salonID}/Specialists/${Data.specialistID}`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'F-lng': currentLng,
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)

        const body = {
            salonID: Data.salonID,
            specialistID: Data.specialistID,
            data,
        }

        dispatch({
            type: EDIT_SPECIAL_LIST_MEMBER,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}

export const changeSpecialistWorkStatusAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.put(
            `${API}Salon/${Data.salonID}/Specialists/${Data.specialistID}/workStatus`,
            Data,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)

        const body = {
            salonID: Data.salonID,
            specialistID: Data.specialistID,
            data: data.Salon,
        }

        dispatch({
            type: CHANGE_SPECIALIST_WORK_STATUS,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const DeleteSpecialListMember = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.delete(
            `${API}Salon/${Data.salonID}/Specialists/${Data.specialistID}`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )
 await dispatch(getSalonSpecialist(Data.salonID))
        console.log(data)

        const body = {
            salonID: Data.salonID,
            specialistID: Data.specialistID,
            data,
        }

        dispatch({
            type: GET_SALON_SPECIALISTS,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}

export const getSalonCategories = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.get(
            `${API}Salon/${Data.salonID}/Category`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)

        const body = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_CATEGORIES,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const editSalonCategory = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.put(
            `${API}Salon/${Data.salonID}/Category/${Data.categoryID}`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)

        const body = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_CATEGORIES,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const deleteSalonCategory = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.delete(
            `${API}Salon/${Data.salonID}/Category/${Data.categoryID}`,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)

        const body = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_CATEGORIES,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const addSalonCategoriesAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}Salon/${Data.salonID}/Category`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)

        const body = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: GET_SALON_CATEGORIES,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}

export const addSalonLeaveAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}Salon/${Data.salonID}/Leave`,
            Data.body,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                    'x-auth-token-server':
                        process.env.NEXT_PUBLIC_APP_ServerToken,
                },
            }
        )

        console.log(data)

        const body = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: ADD_SALON_LEAVES,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const getSalonLeaveAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.get(`${API}Salon/${Data.salonID}/Leave`, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
                'x-auth-token-server': process.env.NEXT_PUBLIC_APP_ServerToken,
            },
        })

        console.log(data)

        const body = {
            salonID: Data.salonID,
            data,
        }

        dispatch({
            type: ADD_SALON_LEAVES,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const getSalonsByServiceID = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(`${API}serviceID`, Data, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
            },
        })

        console.log(data)

        const body = {
            data,
        }

        dispatch({
            type: GET_SALON_BY_SERVICES,
            Payload: body,
        })
    } catch (error) {
        console.log(error)
    }
}
export const AddSalonBranchAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(
            `${API}Salon/Branches/addBranch`,
            Data,
            {
                headers: {
                    'x-auth-user-token': localStorage.getItem('Token'),
                },
            }
        )

        console.log(data, 'AddSalonBranchActionAddSalonBranchAction')

        dispatch({
            type: ADD_SALON_BRANCH,
            Payload: data,
        })
    } catch (error) {
        console.log(error)
    }
}
export const getSalonBranchesAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(`${API}Salon/Branches`, Data, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
            },
        })

        console.log(data)

        dispatch({
            type: GET_SALON_BRANCH,
            Payload: data.branchSalons,
        })
    } catch (error) {
        console.log(error)
    }
}
export const EditSalonProfileAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.put(`${API}Salon/Profile`, Data, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
            },
        })

        console.log(data, 'EditSalonProfileActionEditSalonProfileAction')

        dispatch({
            type: ADD_SALON_PROFILE,
            Payload: data,
        })
    } catch (error) {
        console.log(error)
        throw error
    }
}
export const deleteSalonProfileAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.delete(`${API}Salon/Profile`, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
            },
            data: Data,
        })

        console.log(data, 'EditSalonProfileActionEditSalonProfileAction')

        dispatch({
            type: DELETE_SALON_PROFILE,
            Payload: data,
        })
    } catch (error) {
        console.log(error)
        throw error
    }
}
export const getSalonProfilesAction = (Data) => async (dispatch) => {
    try {
        const { data } = await axios.post(`${API}Salon/Profile`, Data, {
            headers: {
                'x-auth-user-token': localStorage.getItem('Token'),
            },
        })

        console.log(data, 'getSalonProfilesAction')

        dispatch({
            type: GET_SALON_PROFILES,
            Payload: data,
        })
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const changeOnSelectingDate = () => async (dispatch) => {
    try {
        console.log('changeOnSelectingDate... ❤️')

        dispatch({
            type: CHANGE_ON_SELECTING_DATE,
            Payload: {},
        })
    } catch (err) {
        console.log(err)
    }
}
