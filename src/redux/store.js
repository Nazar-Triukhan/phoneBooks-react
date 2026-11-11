import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from 'redux-persist/es/storage'
import contactsSlice from './contactSlice'

const persistConfig = {
    key: 'contacts', 
    storage, 
}

const persistedReducer = persistReducer(persistConfig, contactsSlice)

export const store = configureStore({
    reducer: {
        contacts: persistedReducer, 
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/REGISTER'],
            },
        }),
});

export const persistor = persistStore(store)