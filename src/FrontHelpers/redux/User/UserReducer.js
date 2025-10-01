import { USER_ADD_SALON } from '../UserPanel/UserPanelTypes'
import {
  CLEAR_ALL_UPLOAD_REDUX,
  MULTI_UPLOAD_FILE,
  SINGLE_UPLOAD_FILE,
  USER_BUSINESS_REGISTERED,
  USER_LOGIN,
  USER_REGISTERED
} from './UserTypes'

export const UserReducer = (state = { data: {}, loginData: {} }, action) => {
  switch (action.type) {
    case USER_REGISTERED:
      return {
        ...state,
        data: action.Payload
      }

    case USER_BUSINESS_REGISTERED:
      return {
        ...state,
        data: action.Payload.user
      }

    case USER_ADD_SALON:
      return {
        ...state,
        data: action.Payload.user
      }

    case USER_LOGIN:
      return {
        ...state,
        loginData: action.Payload
       
      }

    default:
      return state
  }
}
export const UserUploads = (state = { data: [] }, action) => {
  switch (action.type) {
    case MULTI_UPLOAD_FILE:
      return {
        ...state,
        data: action.Payload
      }

    case SINGLE_UPLOAD_FILE:
      return {
        ...state,
        data: [action.Payload]
      }
    case CLEAR_ALL_UPLOAD_REDUX:
      return {
        ...state,
        data: []
      }

    default:
      return state
  }
}
