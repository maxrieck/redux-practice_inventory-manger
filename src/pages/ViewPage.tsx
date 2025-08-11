import TestPage from './TestPage'
import { Link } from "react-router-dom";

const ViewPage = () => {



  return (

      <div>
        <h1>View Page</h1>

        <TestPage />
         <Link to='/'>Main Page</Link>

      </div>
  )
}

export default ViewPage