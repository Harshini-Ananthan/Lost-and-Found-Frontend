import { useState, useRef } from "react";
import { useNavigate, Link } from "react-router";
import axios from "axios";
import { toast } from "react-hot-toast";

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const handleNameChange = (e) => {
        setUsername(e.target.value);
    }

    const passwordRef = useRef(null)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
        const pwd = passwordRef.current?.value || "";
        if (!username || !pwd) {
            toast.error("Please provide username and password")
            return
        }
        try {
            const { data } = await axios.post("http://localhost:3000/auth/login", {
                email: username,
                password: pwd
            })
            if (username === "harsh@gmail.com" && pwd === "abc") {
                sessionStorage.setItem("role", 'admin')
                sessionStorage.setItem("isLoggedIn", "true")
                sessionStorage.setItem("userEmail", username)
                navigate('/')
            }
            else {
                sessionStorage.setItem("isLoggedIn", "true")
                sessionStorage.setItem("role", 'user')
                sessionStorage.setItem("userEmail", username)
                navigate('/')
            }
            console.log("response=>", data)
            if (data?.message) toast.success(data.message)
            if (data?.token) sessionStorage.setItem('token', data.token)

        } catch (err) {
            toast.error(err?.response?.data?.message || "Login failed")
            sessionStorage.setItem('isLoggedIn', "false")
        }
    }
    return (
        <div className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 scale-110 animate-subtle-zoom"
                style={{
                    backgroundImage: `url('https://i.pinimg.com/736x/bd/06/02/bd06029476e5b9ad784c2d464ad77c1f.jpg')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-brand-900/40 backdrop-blur-[2px]"></div>
            </div>

            <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-[450px] mx-4 bg-white/20 backdrop-blur-xl px-10 py-12 flex flex-col gap-6 shadow-2xl rounded-3xl border border-white/30">
                <div className="text-center space-y-2">
                    <h1 className="font-black text-4xl text-white tracking-tight">Welcome Back</h1>
                    <p className="text-brand-50/80 font-medium">Log in to your account</p>
                </div>

                <div className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-brand-100 uppercase tracking-widest ml-1">Email Address</label>
                        <input
                            type="text"
                            placeholder="name@gmail.com"
                            className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-2xl focus:border-brand-300 focus:bg-white/20 outline-none transition-all text-white placeholder:text-white/40"
                            value={username}
                            onChange={handleNameChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-brand-100 uppercase tracking-widest ml-1">Password</label>
                        <input
                            type="password"
                            placeholder="•••"
                            className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-2xl focus:border-brand-300 focus:bg-white/20 outline-none transition-all text-white placeholder:text-white/40"
                            ref={passwordRef}
                        />
                    </div>
                </div>

                <button type="submit"
                    className="w-full py-4 bg-white text-brand-700 font-bold rounded-2xl hover:bg-brand-50 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/10"
                >
                    Sign In
                </button>

                <p className="text-center text-white/80 font-medium">
                    New here? <Link to="/signup" className="text-white font-bold hover:underline">Create an account</Link>
                </p>
            </form>
        </div>
    )

}
export default LoginForm