// function App() {
//   return (
//     <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center gap-5">
//       <h1 className="text-3xl font-bold text-green-400">
//         User & Admin Management
//       </h1>

//       <button className="bg-red-600 text-white px-6 py-3 rounded-lg">
//         Get Started
//       </button>
//     </div>
//   );
// }

// export default App;

import { useDispatch, useSelector } from "react-redux";
import { setUser , clearUser } from "./features/auth/authSlice";
import { useEffect } from "react";

function App() {

  const user = useSelector((state) => state.auth.user);

  const dispatch =useDispatch();

   useEffect(()=>{
    console.log(user)
  },[user])

  const handleLogin = () =>{
    dispatch(setUser({
      id : "1",
      name : "shaham",
      gmail : "shaham@gmail.com",
      role : "user"
    }))
  };

  const handleLogout = ()=>{
    dispatch(clearUser())
  }

  return (
    <div>
      <h1>Redux Testing</h1>
      <h2>{user ? user.name : "Not Logged In"}</h2>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default App;