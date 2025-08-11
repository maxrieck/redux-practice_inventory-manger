import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/inventorySlice";
import { useState } from "react";
import type { RootState, AppDispatch } from "../redux/store";
import TestPage from "./TestPage";
import  { Link } from "react-router-dom"


const InventoryMain:React.FC = () => {

    const allInventory = useSelector((state: RootState) => state.inventory.inventory)
    const dispatch = useDispatch<AppDispatch>();

    const [name, setName] = useState<string>("")
    const [category, setCategory] = useState<string>("")


  return (
    <div>
        <TestPage />
        <form
            onSubmit={(e) => {
                e.preventDefault();
                if (name && category) {
                    dispatch(addItem({ id: Date.now(), name, category }));
                    setName("");
                    setCategory("");
                }
            }} >
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Item name"
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">Select category</option>
                <option value="category1">One</option>
                <option value="category2">Two</option>
                <option value="category3">Three</option>
                <option value="category4">Four</option>
            </select>

            <button type="submit">Add</button>
        </form>
    

        <ul>
        {allInventory.map((item: { name: string, category: string, id:number }, index: number) => (
            <li key={index}>
                {item.name} - {item.category} - {item.id}
            </li>
        ))}

        </ul>

        <Link to='/view'>View Page</Link>

        
    </div>
  )
}

export default InventoryMain