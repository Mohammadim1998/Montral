import { combineReducers } from 'redux'

import { HomeReducer } from './Home/HomeReducer'
import { UserReducer, UserUploads } from './User/UserReducer'
import { SalonUserPanelReducer } from './UserPanel/Salon/SalonUserPanelReducer'
import { UserPanelReducer } from './UserPanel/UserPanelReducer'
import { CrmOrdersReducer } from './UserPanel/Orders/OrdersReducer'
import { CrmReducer } from './UserPanel/Crm/CrmReducer'
import BlockingReducer from './UserPanel/Blockings/BlockingReducer'
const rootReducer = combineReducers({
    HomeReducer,
    UserReducer,
    UserPanelReducer,
    UserUploads,
    SalonUserPanelReducer,
    CrmOrdersReducer,
    CrmReducer,
    BlockingReducer
})

export default rootReducer
