import { configureStore } from "@reduxjs/toolkit";
import inventorySlice from "./inventorySlice";
import { persistStore, persistReducer } from "redux-persist";
import storage from 'redux-persist/lib/storage'


const persistConfig = {
    key: 'root',
    storage,
}

const persistedReducer = persistReducer(persistConfig, inventorySlice)

export const store = configureStore({
    reducer: {
        inventory: persistedReducer,
    },
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;