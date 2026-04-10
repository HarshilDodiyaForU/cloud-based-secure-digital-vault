// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Dashboard from "./pages/Dashboard";
// import MyFiles from "./pages/MyFiles";
// import Settings from "./pages/Settings";
// import PublicShare from "./pages/PublicShare";
// import Landing from "./pages/Landing";
// import SharedFiles from "./pages/SharedFiles";
// import { useState, useEffect } from "react";
// import Loader from "./components/Loader";

// function App() {
//   const [loading, setLoading] = useState(true);

// useEffect(() => {

//   setTimeout(() => {
//     setLoading(false);
//   }, 1500);

// }, []);
//   if (loading) {
//   return <Loader />;
// }
//     <Router>
//       <Routes>

//   <Route path="/" element={<Landing />} />
//   <Route path="/login" element={<Login />} />
//   <Route path="/signup" element={<Signup />} />

//   <Route path="/dashboard" element={<Dashboard />} />
//   <Route path="/my-files" element={<MyFiles />} />
//   <Route path="/shared" element={<SharedFiles />} />
//   <Route path="/settings" element={<Settings />} />

//   <Route path="/share/:token" element={<PublicShare />} />

// </Routes>


//     </Router>
  
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import MyFiles from "./pages/MyFiles";
import SharedFiles from "./pages/SharedFiles";
import Settings from "./pages/Settings";
import PublicShare from "./pages/PublicShare";
import ForgotPassword from "./pages/ForgotPassword";
import Loader from "./components/Loader";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <Router>

      <Routes>

        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/my-files" element={<MyFiles />} />
        <Route path="/shared" element={<SharedFiles />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/share/:token" element={<PublicShare />} />
        <Route path="/shared" element={<SharedFiles />} />

      </Routes>

    </Router>
  );
}

export default App;

