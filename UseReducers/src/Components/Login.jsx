import { useReducer } from 'react'
import { Reducer2 } from './Reducers'
// import {Link} from 'react-router-dom'

export const Login = () => {

  const initialstate = {
    username:"",
    password:"",
    islogin:false,
  }

  const [state, dispatch] = useReducer(Reducer2, initialstate)

  const handleForm = (e) => {
    e.preventDefault()
   dispatch({type:"SUCCESS"})

  }


  return (
    <>
    <form onSubmit={handleForm} autoComplete='off'>
      <h1>login</h1>
      <input type="text" value={state.username} onChange={(e)=>dispatch({type:"USERNAME", value:e.target.value})} placeholder='Username'/><br /><br />
      <input type="password" value={state.password} onChange={(e)=>dispatch({type:"PASSWORD", value:e.target.value})} placeholder="Password"/><br /><br />
      <button>Login</button>
      {/* <Link to="/Todo">Login</Link> */}
    </form>
    </>
  )
}
