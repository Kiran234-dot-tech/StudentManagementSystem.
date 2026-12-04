import React, { useEffect, useState } from 'react'

function useFecth(fetchFunction) {
    const [data,setData]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    useEffect(()=>{
        async function getdata() {
            //When the fecthfuntion changes like getByID and getALL , you should reset the loading and error states before starting the new request.
            setLoading(true);
            setError("");
            try{
                const response=await fetchFunction();
                setData(response);

            }
            catch(error){
                setError(error.message);
            }
            finally{
                setLoading(false);
            }
        }
        getdata();
    },[fetchFunction]) //when url changes we need to fetch the new one
    return {
        data,setData,error,loading
    }
}

export default useFecth