import React from 'react'
import * as types from "./ActionType"

const initialState = {
    data: [],
    isLoading: false,
    isError: null,
}
export const ApiReducer = (oldState = initialState, action) => {
    const { type, payload } = action;

    switch (type) {

        case types.GET_API_REQUEST:
            return {
                ...oldState,
                isLoading: true
            }
        case types.GET_API_SUCCESS:
            return {
                ...oldState,
                isLoading: false,
                data: payload
            }
        case types.GET_API_FAILURE:
            return {
                ...oldState,
                isLoading: false,
                isError: payload
            }

        default:
            return oldState

    }
}

