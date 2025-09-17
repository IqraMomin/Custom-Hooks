import { useState, useEffect } from "react";


const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetch(url)
    .then(res=>{
      return res.json();
    })
    .then(res=>{
      setData(res);
      setLoading(false);
    })
      .catch(error => {
        console.log(error);
        setError(error)
        setLoading(false);
    })

  }, [url]);

  return { data, loading, error }
  
};

export default useFetch;
