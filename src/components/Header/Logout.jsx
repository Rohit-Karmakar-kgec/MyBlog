import React from "react";
import { useDispatch } from "react-redux";
import authService from "../../appwrite/auth_service";
import {logout} from "../../features/authSlice"

function Logout(){
    const dispatch = useDispatch();
    const handleLogout = () => {
        authService.logout()
        .then(() => {
            dispatch(logout());
        })
    }

    return (
        <button
        className="inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
        onClick={handleLogout}
        >
            logout
        </button>
    )
}

export default Logout;