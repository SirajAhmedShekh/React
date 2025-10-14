import React from 'react'
import { useLocation, Link } from 'react-router-dom'

export const BreadCrumb = () => {
    const location = useLocation();
    let crumb = "";
    const Bread_Crumb = location.pathname.split("/").filter((el) => el != "").map(curr => {
        crumb += `${curr}`
        return (
            <div key={crumb}>
                <Link to={crumb}>{curr}</Link>
            </div>
        )
    })



    // console.log(Bread_Crumb);
    console.log(crumb);
    
    
  return (
    <div className='crumbs'>
        {
            crumb
        }
    </div>
  )
}
