import { Routes, Route, Navigate } from "react-router";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";
import { Toaster } from "react-hot-toast";
import Home from "./components/Home";
import Items from "./components/Items";
import Found from "./components/Found";
import Lost from "./components/Lost";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";

const App = () => {
    return (
        <>
            <Navbar />
            <Toaster position="top-center" />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginForm />} />
                <Route path="/signup" element={<SignupForm />} />
                <Route path="/items" element={<Items />} />
                <Route path="/found" element={<Found />} />
                <Route path="/lost" element={<Lost />} />
                <Route path="/contact" element={<Contact />} />

            </Routes>
        </>
    )
}
export default App;