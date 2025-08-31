import { configureStore } from "@reduxjs/toolkit";
import appStore from './Slices/app-slice'
let store =configureStore({
    reducer:{
        appStore:appStore

    }
})
export default store