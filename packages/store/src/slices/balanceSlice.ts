import {createSlice,PayloadAction} from "@reduxjs/toolkit";
const initialState:number = 0;

export const balanceSlice=createSlice({
name:"balance",
initialState,
reducers:{
    setBalance:(state,action:PayloadAction<number>)=>{
        return action.payload;
        
        
    },
    addMoney:(state,action:PayloadAction<number>)=>{
        return state+action.payload;
    }
},
})

export const {setBalance,addMoney}=balanceSlice.actions;

export default balanceSlice.reducer
