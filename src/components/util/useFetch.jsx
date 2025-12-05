import React, { useEffect, useState } from 'react'
import axios from 'axios'
const useFetch = (url) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)

    useEffect(()=>{
        const fetchData = async()=>{
            try {
                setLoading(true)
                const response = await axios.get(url)
                if(!response.status === 200) return setError(true)
                setData(response.data.posts)
                setLoading(false)
            } catch (error) {
                // console.log(error)
                setError(true)
            }
        }

        fetchData()
    }, [url])

    return {data, loading, error}
  
}

export default useFetch
