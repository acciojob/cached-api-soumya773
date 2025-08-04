
import React, { useState } from "react";
import './../styles/App.css';
import CachedAPI from "./CachedAPI";

const App = () => {
  const [userId, setUserId] = useState("");

  return (
    <div>
      <h1>Cached API with useMemo</h1>
      <input
        type="number"
        placeholder="Enter User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />
      <CachedAPI userId={userId} />
    </div>
  );
}

export default App
