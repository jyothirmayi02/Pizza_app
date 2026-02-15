import { BrowserRouter,Routes,Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import MyOrders from "./pages/MyOrders";
import Admin from "./pages/Admin";



function App(){
  return(
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard/>
            </ProtectedRoute>
          }
        />
        
        <Route
  path="/my-orders"
  element={
    <ProtectedRoute>
      <MyOrders/>
    </ProtectedRoute>
  }
/>
<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <Admin/>
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>

  );
}

export default App;
