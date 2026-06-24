import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import {ThemeProvider} from "./context/ThemeContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";


function App(){

return(

<ThemeProvider>

<BrowserRouter>

<Routes>


<Route 
path="/" 
element={<Navigate to="/login"/>}
/>


<Route 
path="/register" 
element={<Register/>}
/>


<Route 
path="/login" 
element={<Login/>}
/>


<Route
path="/dashboard"
element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}
/>


</Routes>

</BrowserRouter>
</ThemeProvider>

)

}

export default App;