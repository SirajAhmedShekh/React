import React from 'react'
import { Route, Routes } from "react-router-dom"

import { Home } from "../Pages/Home"
import { Todo } from "../Pages/Todo"
import { TodoLogin } from "../Pages/TodoLogin"
import { TodoSign } from "../Pages/TodoSign"
import { Counter } from "../Components/Counter"
import { Navbaar } from '../Components/Navbaar'
import { PrivateRoutes } from '../Components/PrivateRoutes'


export const AllRoutes = () => {
  return (
    <>
      <Navbaar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/todologin' element={<TodoLogin />}></Route>
        <Route path='/todosign' element={<TodoSign />}></Route>
        <Route path='/counter' element={<Counter />}></Route>
        <Route
          path='/todo'
          element={
            <PrivateRoutes>
              <Todo />
            </PrivateRoutes>
          }
        ></Route>

      </Routes>
    </>
  )
}
