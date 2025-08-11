// import { type Item, type InventoryState, InventoryActionTypes } from "../redux/types";

// const initialState: InventoryState = {
//     inventory: [],
// };


// export const inventoryReducer = (
//     state = initialState,
//     action: 
// ): InventoryState => {
//     switch (action.type) {
//         case InventoryActionTypes.ADD_ITEM: {
//             const newItem: Item = {
//                 id: Date.now(),
//                 name: action.payload as string,
//                 category: action.payload as string,
//             };
//             return { ...state, inventory: [...state.inventory, newItem]}
//         };
//         case InventoryActionTypes.EDIT_IIEM:
//             return {
                
//             };
//         case InventoryActionTypes.REMOVE_ITEM:
//             return {
//                 ...state,
//                 inventory: state.inventory.filter(item => item.id !== action.payload),
//             };
//         default:
//             return state;      

//     }
    
// }

