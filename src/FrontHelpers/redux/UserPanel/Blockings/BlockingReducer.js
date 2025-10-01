import {
  ADD_BLOCKING_TIME,
  GET_BLOCKING_TIMES,
  DELETE_BLOCKING_TIME,
} from './BlockingTypes'

const initialState = {
  blockingTimes: [],
}

const BlockingReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_BLOCKING_TIMES:
      return {
        ...state,
        blockingTimes: action.payload.data,
      }

    case ADD_BLOCKING_TIME:
      return {
        ...state,
        blockingTimes: [...state.blockingTimes, action.payload.data],
      }

    case DELETE_BLOCKING_TIME:
      return {
        ...state,
        blockingTimes: state.blockingTimes.filter(
          (item) => item._id !== action.payload.data.deletedLeaveID
        ),
      }

    default:
      return state
  }
}

export default BlockingReducer
