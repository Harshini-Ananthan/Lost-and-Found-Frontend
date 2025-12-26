import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const Items = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const { data } = await axios.get("http://localhost:3000/items/lost-items");
                setItems(data);
            } catch (error) {
                console.error("Error fetching items:", error);
                toast.error("Failed to load items");
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, []);

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-80px)] p-6 bg-brand-50/30">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="text-center space-y-2">
                    <h2 className="text-4xl font-black text-brand-700 tracking-tight">Recent Reports</h2>
                    <p className="text-brand-500 font-medium">Browse lost and found items in your community</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {items.length > 0 ? (
                        items.map((item) => (
                            <div key={item._id} className="bg-white rounded-3xl shadow-xl border border-brand-100 overflow-hidden transform transition-all hover:scale-[1.02] hover:shadow-2xl">
                                <div className="aspect-square relative overflow-hidden">
                                    <img
                                        src={`http://localhost:3000/${item.image.replace(/\\/g, '/')}`}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-4 right-4">
                                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-md ${item.status === 'Lost'
                                                ? 'bg-red-500/90 text-white'
                                                : 'bg-green-500/90 text-white'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 space-y-3">
                                    <h3 className="text-xl font-bold text-brand-800 line-clamp-1">{item.name}</h3>
                                    <p className="text-brand-500 text-sm line-clamp-2 min-h-[40px]">
                                        {item.description}
                                    </p>
                                    <div className="pt-4 border-t border-brand-50 flex items-center justify-between text-[11px] font-bold text-brand-400 uppercase tracking-widest">
                                        <span>By: {item.postedBy.split('@')[0]}</span>
                                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 bg-white rounded-3xl border-2 border-dashed border-brand-200">
                            <p className="text-brand-400 font-medium">No items reported yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Items;
