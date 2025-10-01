import {
    CHANGE_ON_SELECTING_DATE,
    USER_BUSINESS_REGISTERED,
} from '../../User/UserTypes'
import {
    ADD_SALON_LEAVES,
    ADD_SPECIAL_MEMBER_LEAVES,
    EDIT_SALON,
    EDIT_SPECIAL_LIST_MEMBER,
    GET_SALON_CATEGORIES,
    GET_SALON_CRM,
    GET_SALON_SERVICES,
    GET_SALON_SPECIALISTS,
    USER_ADD_SALON,
    GET_USER_SALONS,
    GET_USER_SALON,
    GET_SALON_BY_SERVICES,
    ADD_SALON_BRANCH,
    GET_SALON_BRANCH,
    CHANGE_SPECIALIST_WORK_STATUS,
    ADD_SALON_PROFILE,
    DELETE_SALON_PROFILE,
    GET_SALON_PROFILES,
} from './SalonUserPanelTypes'

export const SalonUserPanelReducer = (
    state = {
        Salons: [],
        BranchSalons: [],
        Profiles: [],
        message: null,
        UserSalons: [],
        FilteredSalons: [],
        CRM: [],
        onSelectingDate: false,
    },
    action
) => {
    switch (action.type) {
        case USER_BUSINESS_REGISTERED:
            return {
                ...state,
                Salons: [action.Payload.Salon],
            }
        case CHANGE_ON_SELECTING_DATE:
            return {
                ...state,
                onSelectingDate: !state.onSelectingDate,
            }
        case USER_ADD_SALON:
            return {
                ...state,
                Salons: [...state.Salons, action.Payload.Salon],
            }
        case GET_USER_SALONS:
            console.log('**GET_USER_SALONS**', action.Payload)
            return {
                ...state,
                UserSalons: action.Payload,
            }
        case GET_SALON_BY_SERVICES:
            return {
                ...state,
                FilteredSalons: action.Payload.data,
            }
        case GET_USER_SALON:
            const firstSalon = state.Salons
            console.log('GET_USER_SALON', action.Payload)
            firstSalon.push(action.Payload)
            return {
                ...state,
                Salons: [{ ...action.Payload }],
            }
        case EDIT_SALON:
            const Salons1 = state.Salons

            const FindSalon1 = Salons1.find(
                (item) => item?._id === action.Payload._id
            )
            const indexOfSalon1 = Salons1.indexOf(FindSalon1)
            Salons1[indexOfSalon1] = action.Payload

            return {
                ...state,
                Salons: [...Salons1],
            }

        case GET_SALON_SERVICES: {
            const Salons2 = state.Salons || []
            console.log({ Salons2, action })
            const FindSalon2 = Salons2.find(
                (item) => item?._id === action.Payload.SalonID
            )

            if (!FindSalon2) {
                console.warn('Salon not found with ID:', action.Payload.SalonID)
                return state
            }

            const indexOfSalon2 = Salons2.indexOf(FindSalon2)
            const updatedSalon = {
                ...FindSalon2,
                Services: action.Payload.data,
            }

            const updatedSalons = [...Salons2]
            updatedSalons[indexOfSalon2] = updatedSalon

            return {
                ...state,
                Salons: updatedSalons,
            }
        }
        case GET_SALON_CRM:
            const Salons3 = state.Salons
            const IndexSalon3 = Salons3.findIndex(
                (item) => item?._id === action.Payload.SalonID
            )
            Salons3[IndexSalon3].CRM = action.Payload.data
            console.log(IndexSalon3)
            return {
                ...state,
                Salons: [...Salons3],
            }
        case GET_SALON_SPECIALISTS:
            const Salons4 = state.Salons

            const IndexSalon4 = Salons4.findIndex(
                (item) => item?._id === action.Payload.SalonID
            )

            Salons4[IndexSalon4].Specialists = action.Payload.data

            return {
                ...state,
                Salons: [...Salons4],
            }

        // case ADD_SPECIAL_LIST_MEMBER:

        case ADD_SPECIAL_MEMBER_LEAVES:
            const SalonsCopy = state.Salons

            const IndexSalonCopy = SalonsCopy.findIndex(
                (item) => item?._id === action.Payload.SalonID
            )
            const SpecialListCopy = SalonsCopy[IndexSalonCopy].Specialists

            const SpecialMemberIndex = SpecialListCopy.findIndex(
                (item) => item?._id === action.Payload._id
            )
            console.log(action.Payload)

            SalonsCopy[IndexSalonCopy].Specialists[SpecialMemberIndex].Leaves =
                action.Payload.data
            return {
                ...state,
                Salons: [...SalonsCopy],
            }
        case EDIT_SPECIAL_LIST_MEMBER:
            const Salons5 = action.Payload.data

            return {
                ...state,
                Salons: [{ ...Salons5 }],
            }

        case GET_SALON_CATEGORIES:
            const Salons6 = state.Salons

            const findIndexSalon6 = Salons6.findIndex(
                (item) => item?._id === action.Payload.salonID
            )

            Salons6[findIndexSalon6].Categories = action.Payload.data

            return {
                ...state,
                Salons: [...Salons6],
            }

        case ADD_SALON_LEAVES:
            const Salon7 = state.Salons

            const findIndexSalon7 = Salon7.findIndex(
                (item) => item?._id === action.Payload.salonID
            )

            Salon7[findIndexSalon7].Leaves = action.Payload.data

            return {
                ...state,
                Salons: [...Salon7],
            }
        case ADD_SALON_BRANCH:
            console.log({ reducerLog: action.Payload.ParentSalon })
            const updatedSalon = []
            updatedSalon.push(action.Payload.ParentSalon)
            console.log({ updatedSalon })

            return {
                ...state,
                // BranchSalons: [...state.BranchSalons, { ...action.Payload }],
                Salons: updatedSalon,
            }
        case GET_SALON_BRANCH:
            return {
                ...state,
                BranchSalons: action.Payload,
            }
        case CHANGE_SPECIALIST_WORK_STATUS:
            return {
                ...state,
                Salons: [{ ...action.Payload.data }],
            }
        case GET_SALON_PROFILES:
            console.log('GET_SALON_PROFILES payload', action.Payload)
            if (action.Payload.length) {
                return {
                    ...state,
                    Profiles: [...action.Payload],
                }
            } else {
                return {
                    ...state,
                    message: action.Payload.message,
                }
            }
        case ADD_SALON_PROFILE:
            console.log('ADD_SALON_PROFILE payload', action.Payload)
            const filterProfiles = (state.Profiles || []).filter(
                (prf) => prf?._id !== action.Payload.Salon?._id
            )

            const updatedProfiles = [...filterProfiles, action.Payload.Salon]
            return {
                ...state,
                Salons: [action.Payload.Salon || []],
                Profiles: updatedProfiles,
            }
        case DELETE_SALON_PROFILE:
            console.log('DELETE_SALON_PROFILE payload', action.Payload)
            return {
                ...state,
            }
        default:
            return state
    }
}
