import './App.css'
import { Navbar } from "./Components/Navebar"
import { AllRoutes } from "./Routes/AllRoutes"
import {BreadCrumb} from "./Components/BreadCrumb"

function App() {

  return (
    <>
     <Navbar />
     <BreadCrumb/>
      <AllRoutes /> 
    </>
  )
}

export default App
