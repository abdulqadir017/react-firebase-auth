import { useState } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";

function App() {
  const [showSignup, setShowSignup] = useState(true); 

  return (
    <div style={{ textAlign: "center",  }}>
      {showSignup ? (
        <div>
          <Signup setShowSignup={setShowSignup} /> 
          <p>
            Already have an account?{" "}
            <button onClick={() => setShowSignup(false)}>Login</button>
          </p>
        </div>
      ) : (
        <div>
          <Login setShowSignup={setShowSignup} />
          <p>
            Don't have an account?{" "}
            <button onClick={() => setShowSignup(true)}>Signup</button>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
