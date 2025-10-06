
import { useContext } from 'react'
import { CreateContexts } from '../context/ContextProvider'

export const Dummy = () => {

const {count} = useContext(CreateContexts)


  return (
    <>
    <h1>Dummy{count}</h1>

    </>

  )
}
