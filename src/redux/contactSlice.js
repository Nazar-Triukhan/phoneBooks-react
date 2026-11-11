import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    contacts: [], 
}

const contactsSlice = createSlice({
    name: 'contacts', 
    initialState, 
    reducers: {
        deleteItem: (state, action) => {
            state.contacts = state.contacts.filter((item) => item.id !== action.payload)
        }, 
        addItem: (state, action) => {
            state.contacts.push(action.payload)
        }
    }
})

export const {deleteItem, addItem} = contactsSlice.actions;

export default contactsSlice.reducer