import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";

export function App() {
  return (
   
      <Routes>
      {/* public Routes */}
      <Route path='/' element={<Home/>} />
      
       </Routes>
   
  );
}
export default App;
