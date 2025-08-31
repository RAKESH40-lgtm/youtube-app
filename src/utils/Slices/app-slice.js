import { createSlice } from "@reduxjs/toolkit";

const appStore=createSlice({
    name:'appStore',
    initialState:{
        isMenuShow:true
    },
    reducers:{
        showsideBar:(state)=>{
            state.isMenuShow=!state.isMenuShow
        }
    }
})
export const {showsideBar}=appStore.actions
export default appStore.reducer