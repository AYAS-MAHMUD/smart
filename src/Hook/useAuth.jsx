import { use } from "react"
import { AuthContext } from "../Provider/AuthProvider"


export const useAuth=()=>{
    const authInfo = use(AuthContext);
    return authInfo;

}