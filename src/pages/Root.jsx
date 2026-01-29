
import { Outlet } from 'react-router-dom'
import NavBar from '../components/NavBar/NavBar'

const Root = () => {
    const items = [
        {
            content : "Home" ,
            url : "/"
        } ,
        {
            content : "About" ,
            url : "/about"
        } ,
        {
            content : "Service" ,
            url : "/service"
        } ,
        {
            content : "Contact" ,
            url : "/contact"
        } ,
    ]
    return (
        <>
            <NavBar logo = "Trippy" items = {items} />
            <Outlet />
        </>
    )
}

export default Root
