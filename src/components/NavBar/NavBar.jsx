import React from 'react'
import { NavLink } from 'react-router-dom'
import './NavBar.css'
const NavBar = ({logo , items}) => {
    return (
        <nav>
            <h1>{logo}</h1>
            <ul>
                {items?.map((item , index) => {
                    return (
                        <li key={index}><NavLink to={item?.url} className={({isActive})=>isActive? "active" : ""}>{item?.content}</NavLink></li>
                    )
                })}
            </ul>
        </nav>
    )
}

export default NavBar
