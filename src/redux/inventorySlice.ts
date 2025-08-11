import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { InventoryState  } from "./types";

const initialState: InventoryState = {
    inventory: [],
}


const inventorySlice = createSlice({
    name: 'inventoryReducer',
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<{
            id: number, name: string, category: string
            }>) => {
            state.inventory.push(action.payload)
        },

        removeItem: (state, action: PayloadAction<{id: number}>) => {
            const itemToRemove = action.payload;
            state.inventory = state.inventory.filter(item => item.id !== itemToRemove.id);
        },

        editItem: (state, action: PayloadAction<{
            id: number, newName: string, newCategory: string
            }>) => {
            const { id, newName, newCategory } = action.payload;
            const currentItem = state.inventory.find(item => item.id === id);
            if (currentItem) {
                currentItem.name = newName;
                currentItem.category = newCategory
            }

        },
    }
});


export const { addItem, removeItem, editItem} = inventorySlice.actions;
export default inventorySlice.reducer;