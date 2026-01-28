import * as types from './Action'

import {
dataLoad,
removedata,
dataSave,
} from '../LocalStorage/localStorage'

const tokenKey = 'token';
const tokenValue = dataLoad(tokenKey);


const initialValue = {
  token: tokenValue || '',
  isAuth: tokenValue ? true : false,
  isError: null,
  isLoading: false
};

export const authReducer = (state = initialValue, action) => {
  switch (action.type) {

    case types.REMOVE_TOKEN: {
      removedata(tokenKey)
      return {
        ...state,
        token:'',
        isAuth: false,
      };
    }
      
      case types.LOGIN_REQUEST:
        return {
          ...state,
          isLoading: true,
        };

    case types.LOGIN_SUCCESSFULL: {
      // if (action.payload !== "fakeToken") return state;

      dataSave(tokenKey, action.payload);
      
      return {
        ...state,
        isLoading: false,
        isAuth: true,
        token: action.payload,
        isError: null,
      };
    }

    case types.LOGIN_FAILURE:
      return {
        ...state,
        isLoading: false,
        isError: action.payload,
      };

    default:
      return state;
  }
};