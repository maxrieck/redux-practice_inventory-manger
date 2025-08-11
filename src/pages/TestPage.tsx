import { useSelector } from "react-redux";
import { type RootState } from "../redux/store"


const TestPage:React.FC = () => {
    const allInventory = useSelector((state: RootState) => state.inventory.inventory)


    return (

    <div style={{display:'flex',border:'solid 1px' }}>
        {allInventory.map((item:{name:string, category:string, id:number}, index:number) => (
            <div key={index} style={{border:'solid 1px', margin:'1rem', padding: '1rem'}}>
                <h3>{item.name}</h3>                
                <p>{item.category}</p>               
                <p>{item.id}</p>
            </div>
        ))}
    </div>
    )
}

export default TestPage