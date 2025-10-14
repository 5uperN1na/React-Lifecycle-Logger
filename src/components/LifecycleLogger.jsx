import { useState, useEffect } from "react";

const LifecycleLogger = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component mounted...");

    return () => {
      console.log("Component unmounted...");
    };
  }, []);

  useEffect(() => {
    if (count > 0) {
      console.log("Component updated...", count);
    }
  }, [count]);

  const incrementCount = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="logger-container">
      <h2>Lifecycle Logger--Functional Components</h2>
      <p> Count: {count}</p>
      <button onClick={incrementCount} className="secondary-btn">
        Update
      </button>
    </div>
  );
};

export default LifecycleLogger;
