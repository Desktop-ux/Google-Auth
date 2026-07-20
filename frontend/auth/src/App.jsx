import "./App.css";
import GoogleLoginButton from "./components/GoogleLoginButton";
import {BrowserRouter, Routes , Route , Navigate} from 'react-router-dom'
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import PageNotFOund from "./Components/PageNotFOund";

function App() {
  // console.log(import.meta.env.VITE_GOOGLE_CLIENT_ID);
  return (
    <Routes>
      <Route path="/" element={<GoogleLoginButton/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="" element={<Navigate to="/PageNotFOund" />}/>
    </Routes>
  );
}

export default App;