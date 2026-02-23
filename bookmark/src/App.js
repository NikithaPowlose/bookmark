import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./Welcome";
import Login from "./Login";
import Signup from "./Signup";
import Home from "./Home";
import AddUrl from "./AddUrl";
import EditUrl from "./EditUrl";


function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Welcome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add" element={<AddUrl />} />
        <Route path="/home" element={<Home />} />
        <Route path="/edit/:id" element={<EditUrl />} />
        </Routes>
    </BrowserRouter>
  );
}
export default App;