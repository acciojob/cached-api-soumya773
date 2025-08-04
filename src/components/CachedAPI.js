import React, { useState, useEffect, useMemo } from "react";

const CachedAPI = ({ userId }) => {
    const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Memoized API URL (changes only if userId changes)
  const apiUrl = useMemo(() => {
    return userId
      ? `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
      : "https://jsonplaceholder.typicode.com/posts";
  }, [userId]);

  useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(apiUrl);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, [apiUrl]);

  return (
   <div>
      <h2>Posts {userId && `for User ${userId}`}</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {data.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CachedAPI