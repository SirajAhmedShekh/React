
import * as types from "../ReduxApi/ActionType"

const getApiRequest = (payload) => {
    return {type:types.GET_API_REQUEST, payload}
}
const getApiSuccess = (payload) => {
    return {type:types.GET_API_SUCCESS, payload}
}
const getApiFailure = (payload) => {
    return {type:types.GET_API_FAILURE, payload}
}


export {
    getApiRequest,
    getApiSuccess,
    getApiFailure,
};