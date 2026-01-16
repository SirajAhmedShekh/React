import { useEffect, useState } from 'react'
import {useParams, Link} from 'react-router-dom';
import { FetchData } from '../api/Single_page';

export const Info_Page = () => {
    const {userId} = useParams();
    const {data, setData} = useState(null);

    useEffect(() =>{
        const getData = async() => {
            try {
                const res= await FetchData(`https://reqres.in/api/users/${userId}`);
                setData(res.data.data);
            } catch (error) {
                console.log("🚀 ~ error:", error);
            } finally {
                console.log('finished the process !!');
                
            }
        };
        getData();
    },[userId]);

    if(!data) return <h2>Loading....</h2>
    
  return (
    <div key={data.id}>
        <img src={data.avatar} alt={data.first_name} />
        <h2>{data.email}</h2>
        <h3>{data.first_name}</h3>
        <h3>{data.last_name}</h3>
        <Link to="/singlePage">Back</Link>
    </div>
  );
};


