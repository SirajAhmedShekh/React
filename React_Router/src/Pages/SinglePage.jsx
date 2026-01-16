import axios from 'axios';
import {useEffect, useState} from 'react'
import { FetchData } from '../api/Single_page'

export const SinglePage = () => {
    const [store, setStore] = useState([]);

// const handleDetail = () => {};


useEffect(() => {
  const getData = () => {
    FetchData(`https://reqres.in/api/users`)
    .than((res) => setStore(res.data.data))
    .catch((err) => console.log(err))
    .finally(console.log('finished the process'))
  };
  getData();
},[]);

if(!store) return <h2>Loading....</h2>

  return (
    <>
    {store.map((el) => {
      <div key={el.id}>
        <Link to={`/singlePage/${el.id}`}></Link>
         <img src={el.avatar} alt={el.first_name} />
        <h2>{el.email}</h2>
        <h3>{el.first_name}</h3>
        <h3>{el.last_name}</h3>
      </div>
    })}
    </>
  );
};
