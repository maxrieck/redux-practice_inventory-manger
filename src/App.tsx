import './App.css'
import InventoryMain from './pages/InventoryMain'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ViewPage from './pages/ViewPage';

function App() {
 

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route>
          <Route path="/" element={<InventoryMain />} />
          <Route path="/view" element={<ViewPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
