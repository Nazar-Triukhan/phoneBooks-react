import { createSlice , createAsyncThunk} from "@reduxjs/toolkit";
import { API_URL } from "./contactApi";

const initialState = {
    contacts: [], 
    isLoading: false, 
    error: null, 
}

export const fetchUrl = createAsyncThunk('contacts/fetchUrl', async () => {
    const responts = await fetch(API_URL)

    if(!responts.ok) {
        throw new Error('Не прийшли дані')
    }

    const data = await responts.json()

    return data
})

export const addContact = createAsyncThunk('contacts/addContact', async (newContact) => {
    const responts = await fetch(API_URL, {
    method: "POST", 
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify(newContact)
    })

    if(!responts.ok) {
        throw new Error('Не добаилися нові контакти')
    }

    const data = await responts.json()

    return data
})

export const deleteContact = createAsyncThunk('contacts/delete', async (contactId) => {
    const responts = await fetch(`${API_URL}/${contactId}`, {
        method: "DELETE"
    })

        if(!responts.ok) {
        throw new Error('Не добаилися нові контакти')
    }

    return contactId
})


const contactsSlice = createSlice({
    name: 'contacts', 
    initialState, 
    reducers: {}, 
    extraReducers: (build) => {
        build
        .addCase(fetchUrl.pending, (state) => {
            state.isLoading = true
            state.error = false
        })
        .addCase(fetchUrl.fulfilled, (state, action) => {
            state.isLoading = false
            state.contacts = action.payload
        })
        .addCase(fetchUrl.rejected, (state, action) => {
            state.isLoading = false
            state.error = action.error.message
        })

        .addCase(addContact.pending,(state) => {
            state.isLoading = true
            state.error = false
        } )
        .addCase(addContact.fulfilled,(state, action) => {
            state.isLoading = false
            state.contacts.push(action.payload)
        } )
        .addCase(addContact.rejected,(state, action) => {
            state.isLoading = false
            state.error = action.error.message
        } )

        .addCase(deleteContact.pending, (state) => {
            state.isLoading = true
            state.error = false
        })
        .addCase(deleteContact.fulfilled, (state, action) => {
            state.isLoading = false
            state.contacts = state.contacts.filter(item => item.id !== action.payload)
        })
        .addCase(deleteContact.rejected, (state, action) => {
            state.isLoading = false
            state.error = action.error.message
        })
    }
})

export default contactsSlice.reducer