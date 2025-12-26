import { useState } from "react";
import { useNavigate, Link } from "react-router";
import axios from "axios";
import { toast } from "react-hot-toast";

const SignupForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        rollno: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, password, rollno } = formData;

        if (!name || !email || !password || !rollno) {
            toast.error("Please provide all fields");
            return;
        }

        try {
            const { data } = await axios.post("http://localhost:3000/auth/register", formData);
            toast.success(data.message || "Registration successful");
            navigate('/login');
        } catch (err) {
            toast.error(err?.response?.data?.error || "Registration failed");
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

            <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-[450px] mx-4 bg-white/20 backdrop-blur-xl px-10 py-10 flex flex-col gap-5 shadow-2xl rounded-3xl border border-white/30">
                <div className="text-center space-y-1">
                    <h1 className="font-black text-4xl text-white tracking-tight text-center">Join Us</h1>
                    <p className="text-brand-50/80 font-medium">Create your FoundIt account</p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-brand-100 uppercase tracking-widest ml-1">Full Name</label>
                        <input
                            name="name"
                            type="text"
                            placeholder="Name"
                            className="w-full p-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-brand-300 focus:bg-white/20 outline-none transition-all text-white placeholder:text-white/40"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-brand-100 uppercase tracking-widest ml-1">Email Address</label>
                        <input
                            name="email"
                            type="email"
                            placeholder="name@gmail.com"
                            className="w-full p-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-brand-300 focus:bg-white/20 outline-none transition-all text-white placeholder:text-white/40"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-brand-100 uppercase tracking-widest ml-1">Roll Number</label>
                        <input
                            name="rollno"
                            type="text"
                            placeholder="e.g. 24CS084"
                            className="w-full p-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-brand-300 focus:bg-white/20 outline-none transition-all text-white placeholder:text-white/40"
                            value={formData.rollno}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-brand-100 uppercase tracking-widest ml-1">Password</label>
                        <input
                            name="password"
                            type="password"
                            placeholder="•••"
                            className="w-full p-3.5 bg-white/10 border-2 border-white/20 rounded-xl focus:border-brand-300 focus:bg-white/20 outline-none transition-all text-white placeholder:text-white/40"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <button type="submit"
                    className="w-full py-4 bg-white text-brand-700 font-bold rounded-2xl hover:bg-brand-50 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/10 mt-2"
                >
                    Create Account
                </button>

                <p className="text-center text-white/80 font-medium text-sm">
                    Already have an account? <Link to="/login" className="text-white font-bold hover:underline">Log in</Link>
                </p>
            </form>
        </div>
    )

}

export default SignupForm;
