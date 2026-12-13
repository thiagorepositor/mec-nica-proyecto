import { BrowserRouter, Routes, Route } from "react-router-dom";

import Registro from "./pages/Registro";
import Login from "./pages/Login";


export default function App() {
  

  return (
    <div>
      <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login></Login>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/registro" element={<Registro></Registro>}></Route>

      </Routes>
      </BrowserRouter>
    </div>
  )
}
