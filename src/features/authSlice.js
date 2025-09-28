import { createSlice } from "@reduxjs/toolkit";
import { defaultAllowedOrigins } from "vite";

const initialState = {
    status : false,
    userData : null
}

const authSlice = createSlice({
    name : "auth",
    initialState : initialState,
    reducers : {
        login : (state, action) => {
            state.status = true;
            state.userData = action.payload;
        },
        
        logout : (state, action) => {
            state.status = false;
        }
    }
})

export const {login, logout} = authSlice.actions;
export default authSlice;