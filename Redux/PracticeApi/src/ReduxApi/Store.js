import {legacy_createStore} from "redux"

import {ApiReducer} from "../ReduxApi/Reducer"


export const myStore = legacy_createStore(ApiReducer)