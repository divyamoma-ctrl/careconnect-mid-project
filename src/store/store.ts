import {configureStore} from "@reduxjs/toolkit"
// import globalReducer from "./slice/global.slice"
import authReducer from "./slice/auth.slice"
import userManagementReducer from "./slice/userManangement.slice"
import campaignCrudReducer from "./slice/campaignCrud.slice";
import campaignSupportReducer from "./slice/campaignSupport.slice"
import opportunityCrudReducer from "./slice/opportunityCrud.slice";
import opportunityApplicationCrudReducer from "./slice/opportunityApplicationCrud.slice";
import supportRequestReducer from "./slice/supportRequestCrud.slice";
import globalReducer from "./slice/global.slice";
import donationCrudReducer from "./slice/donationCrud.slice"
import notificationReducer from "./slice/notification.slice"


const store = configureStore({
    reducer: {
        global: globalReducer,
        auth: authReducer,
         userManagement: userManagementReducer,
         campaignCrud: campaignCrudReducer,
         campaignSupport: campaignSupportReducer,
         opportunityCrud: opportunityCrudReducer,
         opportunityApplicationCrud: opportunityApplicationCrudReducer,
        supportRequest: supportRequestReducer,
        donationCrud: donationCrudReducer,
         notification: notificationReducer,
    }
})

export default store;