import {Routes, Route, Link } from 'react-router-dom'
import {Home} from '../Pages/Home'
import {About} from '../Pages/About'
import {Contact} from '../Pages/Contact'
import {NotFoundPage} from '../Pages/NotFoundPage'



export const AllRoutes = () => {
  return <>
    <Routes>
    <Route path='/' element= {<Home/>}></Route>
    <Route path='/About' element= {<About/>}></Route>
    <Route path='/Contact' element= {<Contact/>}></Route>
    <Route path='*' element= {<NotFoundPage/>}></Route>
    </Routes>
    </>
}
