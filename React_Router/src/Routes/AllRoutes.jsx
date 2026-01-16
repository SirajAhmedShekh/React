import {Routes, Route, Link } from 'react-router-dom'

import {Home} from '../Pages/Home'
import {About} from '../Pages/About'
import {Contact} from '../Pages/Contact'
import {NotFoundPage} from '../Pages/NotFoundPage'
import {Info_Page} from '../Pages/Info_Page'
import { SinglePage } from '../Pages/SinglePage'


export const AllRoutes = () => {
  return <>
    <Routes>
    <Route path='/' element= {<Home />}></Route>
    <Route path='/About' element= {<About />}></Route>
    <Route path='/Contact' element= {<Contact />}></Route>
    <Route path='/singlePage' element= {<SinglePage />}></Route>
    <Route path='/singlePage/:userId' element= {<Info_Page />}></Route>
    <Route path='*' element= {<NotFoundPage />}></Route>
    </Routes>
    </>
}
