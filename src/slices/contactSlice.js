import { createSlice } from "@reduxjs/toolkit";

const initialState = {};
const  contactSlice = createSlice({
    name: 'contact',
    initialState,
    reducers: {
        addContact(_state, action) {
            return action.payload;
        }
    }
});
export const { addContact } = contactSlice.actions;
export default contactSlice.reducer;