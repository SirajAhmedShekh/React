import axios from 'axios'
import { useEffect, useState } from 'react'

const getData = async (url) => {
    try {
        let res = await axios.get(url)
        return res.data;

    } catch (error) {
        console.log(error);
    }
}


export const ListTodo = (props) => {

    const [apiData, setApiData] = useState(null);
    const [isloading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)


    let api = 'https://api-database-1.onrender.com/ToDo';


    const hendleEdite = async (id) => {

        try {
            let updateEdit = {
                isEdit: true
            }

            await axios.patch(`${api}/${id}`, updateEdit);

            setApiData((prev) =>
                prev.map((todo) =>
                    todo.id === id ? { ...todo, ...updateEdit } : todo
                )
            );


        } catch (error) {
            console.log(error);
        }

    };

    const hendledelet = async (id) => {
        await axios.delete(`${api}/${id}`);
        setApiData((prev) => prev.filter((item) => item.id !== id))
    }


    useEffect(() => {
        const fetchData = async () => {
            try {
                let res1 = await getData(api)
                setApiData(res1);
            } catch (error) {
                console.log(error);
                setIsError(true)
            }
            finally {
                setIsLoading(false);
            }
        }
        fetchData();
    }, [props.props]);

    if (isloading) return <h1>Loading....</h1>
    if (isError) return <h1>404 Error....</h1>

    return (
        <>
            <h1>ListTodo</h1>
            {
                apiData?.map((el) => (
                    <div key={el.id}>
                        <input type="checkbox" />

                        {
                            el.isEdit ? <input value={el.todo} onChange={(e) =>
                                setApiData((prev) =>
                                    prev.map((item) =>
                                        item.id === el.id ? { ...item, todo: e.target.value } : item
                                    )
                                )
                            } />
                                : <h1>{el.todo}</h1>
                        }
                        <button onClick={() => hendleEdite(el.id)}>edit</button>
                        <button onClick={() => hendledelet(el.id)}>delete</button>
                    </div>
                ))
            }
        </>
    )
}
