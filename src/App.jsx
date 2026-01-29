/* import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import LogIn from "./pages/LogIn"
import NavBar from "./components/NavBar/NavBar"
import Courses from "./pages/Courses"
import AddCourse from "./pages/AddCourse"
import EditCourse from "./pages/EditCourse"
import ListCourse from "./pages/ListCourse" */
import { createContext, useState } from "react"
import Parent from "./components/Memo/Parent"

export const NameContext = createContext(null)

function App() {
  const [name , setName] = useState("")
  /* let name = "mohammed" */
  return (
    <>
      <Parent />
    </>
  )
}

/* url:
protocol://domain/endPoint
*/

export default App
