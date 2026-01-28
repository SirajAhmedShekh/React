import { LoginCompo } from '../Components/Login';
import { useDispatch, useSelector } from "react-redux";

import {loginFailure, loginSuccessfull} from "../Auth/Action"


export const TodoLogin = () => {

  const dispatch = useDispatch();
  const { isLoading, isError } = useSelector((state) => state.auths)

const handleLogin=({email,pass})=>{
    if (email === 'admin' && pass === 'admin@1234') {
      dispatch(loginSuccessfull("fakeToken_siraj"));
    } else {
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
