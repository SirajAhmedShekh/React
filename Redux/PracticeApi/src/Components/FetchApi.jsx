// 'https://fakestoreapi.com/products/'

import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {
    getApiRequest,
    getApiSuccess,
    getApiFailure} from "../ReduxApi/Action"
import axios from 'axios';

export const FetchApi = () => {

    const dispatch = useDispatch()

    const {data, isLoading, isError} = useSelector((state) => state)

    useEffect(() => {
        dispatch(getApiRequest());
        axios
        .get('https://fakestoreapi.com/products')
        .then((res) =>dispatch(getApiSuccess(res.data)))
        .catch((error) => {
            dispatch(getApiFailure(error));    
        });
    },[])
  
    if(isLoading) return <h1>Loding...</h1>
    if(isError) return <h1>Error...</h1>

    

    return (
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr'}}>
        { data.map((el) => (
            <div key={el.id}>
            <img src={el.image} style={{width:'300px'}}/>
            <p>{el.title}</p>
            </div>
        ))}
            
        </div>
    )

}
