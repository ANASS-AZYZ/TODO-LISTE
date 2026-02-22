import { createSlice } from "@reduxjs/toolkit";

const initialState={
    value:0,
    history:[]
};

const counterSlice=createSlice({
    name:"counter",
    initialState,
    reducers:{
        increment:(state)=>{
            state.value++;
        },
        decrement:(state)=>{
            state.value--;
        },
        incrementByAmount:(state, action)=>{
            state.value += action.payload;
        },
        saveHistory:(state)=>{
            state.history.push(state.value);
        }
    },
});

export const {
    increment,
    decrement,
    incrementByAmount,
    saveHistory
}=counterSlice.actions;
export default counterSlice.reducer;













