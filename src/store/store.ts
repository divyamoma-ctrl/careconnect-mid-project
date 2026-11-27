import {configureStore} from "@reduxjs/toolkit"
// import globalReducer from "./slice/global.slice"
import authReducer from "./slice/auth.slice"

const store = configureStore({
    reducer: {
        // global: globalReducer,
        auth: authReducer,
    }
})

export default store;