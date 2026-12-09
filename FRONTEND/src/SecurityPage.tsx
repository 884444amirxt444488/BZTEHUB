import { Navigate, Outlet } from "react-router-dom"



export default function SecurityCap() {
    
    const accessToken = localStorage.getItem("AccessToken")

    if (!accessToken) {
        return <Navigate to={"/Auth"} replace />
    }

    return <Outlet />



}











