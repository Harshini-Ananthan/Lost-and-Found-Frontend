import { useState } from "react";
import { toast } from "react-hot-toast";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Contact Form Submitted:", formData);
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-brand-50/30">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-brand-100 flex flex-col gap-6 transform transition-all"
            >
                <div className="text-center space-y-2">
                    <h2 className="text-4xl font-black text-brand-700 tracking-tight">Contact Us</h2>
                    <p className="text-brand-500 font-medium">Have questions? We're here to help.</p>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-600 ml-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        className="w-full p-4 bg-brand-50/30 border-2 border-brand-100 rounded-2xl focus:border-brand-400 focus:bg-white outline-none transition-all placeholder:text-brand-300"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-600 ml-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        className="w-full p-4 bg-brand-50/30 border-2 border-brand-100 rounded-2xl focus:border-brand-400 focus:bg-white outline-none transition-all placeholder:text-brand-300"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-600 ml-1">Message</label>
                    <textarea
                        name="message"
                        placeholder="How can we help you?"
                        rows="4"
                        className="w-full p-4 bg-brand-50/30 border-2 border-brand-100 rounded-2xl focus:border-brand-400 focus:bg-white outline-none transition-all resize-none placeholder:text-brand-300"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="mt-4 w-full bg-gradient-to-r from-brand-500 to-brand-600 text-white py-4 rounded-2xl font-bold text-lg hover:from-brand-600 hover:to-brand-700 shadow-xl shadow-brand-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
};

export default Contact;
