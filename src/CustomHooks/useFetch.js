import {useState,useEffect} from 'react';

 export const useFetch =(url)=> {
    const [data,setData] = useState([])

    useEffect(()=>{
        const fetchTodo =async () =>{
            const res= await fetch(url);

            const jsonRes= await res.json();

            setData(jsonRes)
        }

        fetchTodo()
    },[url])
    return {data}
 }