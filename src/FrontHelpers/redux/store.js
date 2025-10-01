import rootReducer from './RootReducer'
import { applyMiddleware, compose, createStore } from 'redux'
import ReduxThunk from 'redux-thunk'

const initialState = {}

const middlewares = [ReduxThunk]

const store = createStore(
  rootReducer,
  initialState,
  applyMiddleware(...middlewares)
)

export default store
