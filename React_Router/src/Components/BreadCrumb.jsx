import React from 'react'
import { useLocation, Link } from 'react-router-dom'

export const BreadCrumb = () => {
    const location = useLocation();
    let crumb = "";
    const Bread_Crumb = location.pathname.split("/").filter((el) => el != "").map(curr => {
        crumb += `${curr}`
        return (
            <div key={crumb} className='crumb'>
                <Link to={crumb}>{curr}</Link>
            </div>
        )
    });    
    
  return (
    <div className='crumbs'>{crumb }</div>
  )
}
