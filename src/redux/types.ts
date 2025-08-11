
export interface Item {
    id: number;
    name: string;
    category: string;
    rating?: number;
}

export interface InventoryState {
    inventory: Item[];
}

// export const InventoryActionTypes = {
//     ADD_ITEM: 'ADD_ITEM',
//     EDIT_IIEM: 'EDIT_ITEM',
//     REMOVE_ITEM: 'REMOVE_ITEM',
//     RATE_ITEM: 'RATE_ITEM',
// } as const;
// export type InventoryActionTypes = 
// typeof InventoryActionTypes[keyof typeof InventoryActionTypes]


// export const addItem = (name: string, category: string) => ({
//     type: InventoryActionTypes.ADD_ITEM,
//     payload: name, category,
// })

// export const editItem = (id: number, name: string, category: string) => ({
//     type: InventoryActionTypes.EDIT_IIEM,
//     payload: id, name, category
// })

// export const removeItem = (id: number) => ({
//     type: InventoryActionTypes.REMOVE_ITEM,
//     payload: id,
// })

// export const rateItem = (id: number, rating: number) => ({
//     type: InventoryActionTypes.RATE_ITEM,
//     payload: id, rating,
// })