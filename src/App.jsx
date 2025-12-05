
import { Navbar } from "./components/Home";
import { Outlet } from "react-router-dom";





const App = () => {
  return ( 
    <div className="flex flex-col justify-center gap-10 items-center h-screen">
    <Navbar/>
    <Outlet/>
    </div>
  )
}

export default App;