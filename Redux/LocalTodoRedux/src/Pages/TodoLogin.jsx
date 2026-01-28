import { LoginCompo } from '../Components/Login';
import { useDispatch, useSelector } from "react-redux";
import axios from "axios"

import {loginFailure, loginSuccessfull} from "../Auth/Action"


export const TodoLogin = () => {

  const dispatch = useDispatch();
  const { isLoading, isError } = useSelector((state) => state.auths)

const handleLogin=async({email,pass})=>{
   try {
    const res = await axios.post ('https://reqres.in/api/login', {
      email:email,
      password:pass

    })
    dispatch(loginSuccessfull(res.data.token));
    
   } catch (dispatch) {
      dispatch(loginFailure("wrong_credentials"));
   }
}

  if (isLoading) return <h1>loading....</h1>

  return (
    <>
      <LoginCompo props={handleLogin} />
      {isError && <h1>something went wrong..... </h1>}
    </>
  );
};
