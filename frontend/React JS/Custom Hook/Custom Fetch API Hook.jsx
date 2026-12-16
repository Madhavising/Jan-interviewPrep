import React, { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(url);
        const apiData = await res.json();
        setData(apiData);
      } catch (error) {
        console.log(error.message);
      }
    }
    fetchData();
  }, [url]);

  return data;
};

export default useFetch;

/* import React, { useEffect, useState } from "react";

export default function useFetchHook (url) {
  const [data, setData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      try {
         const res = await fetch(url);
         const apiData = await res.json();
         setData(apiData);
      } catch (error) {
        console.log(error.message)
      }
}

    fetchData();
  }, [url]);

  return data
};
 */
