import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-hot-toast";

const Found = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        image: null
    });

    useEffect(() => {
        const isLoggedIn = sessionStorage.getItem("isLoggedIn");
        if (isLoggedIn !== "true") {
            toast.error("Please login to report a found item");
            navigate("/login");
        }
    }, [navigate]);

    const handleChange = (e) => {
        if (e.target.name === "image") {
            setFormData({ ...formData, image: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userEmail = sessionStorage.getItem("userEmail");
        if (!userEmail) {
            toast.error("User session expired. Please login again.");
            navigate("/login");
            return;
        }

        const data = new FormData();
        data.append("name", formData.name);
        data.append("description", formData.description);
        data.append("image", formData.image);
        data.append("postedBy", userEmail);
        data.append("status", "Found");

        try {
            const response = await fetch("http://localhost:3000/items/report-lost", {
                method: "POST",
                body: data,
            });

            const result = await response.json();

            if (response.ok) {
                toast.success("Found item reported successfully!");
                navigate("/items");
            } else {
                toast.error(result.message || "Failed to report found item");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            toast.error("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-brand-50/10">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-brand-100 flex flex-col gap-6 transform transition-all"
            >
                <div className="text-center space-y-2">
                    <h2 className="text-4xl font-black text-green-600 tracking-tight">Report Found</h2>
                    <p className="text-brand-500 font-medium">Helping lost items find their way back home</p>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-600 ml-1">Item Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="e.g. Blue Wallet"
                        className="w-full p-4 bg-brand-50/30 border-2 border-brand-100 rounded-2xl focus:border-green-400 focus:bg-white outline-none transition-all placeholder:text-brand-300"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-600 ml-1">Description</label>
                    <textarea
                        name="description"
                        placeholder="Where did you find it? Any specific details..."
                        rows="4"
                        className="w-full p-4 bg-brand-50/30 border-2 border-brand-100 rounded-2xl focus:border-green-400 focus:bg-white outline-none transition-all resize-none placeholder:text-brand-300"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-600 ml-1">Upload Image</label>
                    <div className="relative group border-2 border-dashed border-brand-200 rounded-2xl p-4 hover:border-green-400 transition-colors bg-brand-50/10">
                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            onChange={handleChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            required
                        />
                        <div className="flex flex-col items-center justify-center gap-2 py-4">
                            <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-green-100 group-hover:text-green-600 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                                </svg>
                            </div>
                            <p className="text-sm font-semibold text-brand-700">
                                {formData.image ? formData.image.name : "Click to upload an image"}
                            </p>
                            <p className="text-xs text-brand-400">PNG, JPG or WEBP (Max 5MB)</p>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="mt-4 w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-2xl font-bold text-lg hover:from-green-600 hover:to-green-700 shadow-xl shadow-green-100 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                    Register Found Item
                </button>
            </form>
        </div>
    );
};

export default Found;
