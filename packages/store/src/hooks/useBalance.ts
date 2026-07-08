import {  useSelector } from "react-redux";

import type {RootState} from "../store";
export const useBalance=()=>{
    const value=useSelector((state:RootState)=>  state.balance  )
    return value
}