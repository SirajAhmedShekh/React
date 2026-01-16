import axios from 'axios'

//

export const FetchData = (url) => {

    try {
        let res = axios.get(url, {
            headers: {
                'Contect-type': 'application/json',
                'x-api-key': 'reqres-free-v1',
            },
        });
        return res;
    } catch (error) {
        console.log("🚀 ~ error:", error);   
    }
};