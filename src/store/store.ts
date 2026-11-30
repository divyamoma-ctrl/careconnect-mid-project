import {configureStore} from "@reduxjs/toolkit"
// import globalReducer from "./slice/global.slice"
import authReducer from "./slice/auth.slice"
import userManagementReducer from "./slice/userManangement.slice"
import campaignCrudReducer from "./slice/campaignCrud.slice";
import campaignSupportReducer from "./slice/campaignSupport.slice"

const store = configureStore({
    reducer: {
        // global: globalReducer,
        auth: authReducer,
         userManagement: userManagementReducer,
         campaignCrud: campaignCrudReducer,
         campaignSupport: campaignSupportReducer,
    }
})

export default store;