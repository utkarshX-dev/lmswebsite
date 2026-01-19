import { FaArrowLeft } from "react-icons/fa";
import { IoMic } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import ai from "../assets/ai.png";
import start from "../assets/start.mp3";
import { serverUrl } from "../App";
import Card from "../components/Card";
function SearchWithAi() {
    const navigate = useNavigate();
    const startSoundRef = useRef(null);

    const [input, setInput] = useState("");
    const [recommendations, setRecommendations] = useState([]);
    const [voicesLoaded, setVoicesLoaded] = useState(false);

    useEffect(() => {
        startSoundRef.current = new Audio(start);

        const loadVoices = () => {
            const voices = window.speechSynthesis.getVoices();
            if (voices.length) setVoicesLoaded(true);
        };

        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }, []);

    function speak(text) {
        if (!voicesLoaded) return;

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-US";
        utterance.pitch = 1.2;
        utterance.rate = 0.95;

        const voices = window.speechSynthesis.getVoices();
        const femaleVoice =
            voices.find(v => v.name.toLowerCase().includes("zira")) ||
            voices.find(v => v.name.toLowerCase().includes("female")) ||
            voices.find(v => v.name.toLowerCase().includes("google uk english female")) ||
            voices.find(v => v.lang === "en-US");

        if (femaleVoice) utterance.voice = femaleVoice;

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    }
   

    const handleRecommendations = async () => {
        if (!input.trim()) {
            toast.error("Please enter a search query");
            return;
        }

        try {
            const res = await axios.post(`${serverUrl}/course/search`, { input });

            if (!res.data || res.data.courses.length === 0) {
                setRecommendations([]);
                toast.info("No recommendations found");
                speak("Sorry, I could not find any course recommendation for your query");
                return;
            }

            setRecommendations(res.data.courses);
            toast.success("Recommendations fetched");
            speak("Here are some course recommendations for you");
            setInput("");
        } catch {
            toast.error("Failed to fetch recommendations");
        }
    };

    const handleSearch = () => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            toast.error("Speech recognition not supported");
            return;
        }

        startSoundRef.current?.play();

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.interimResults = false;

        recognition.onresult = (e) => {
            setInput(e.results[0][0].transcript.trim());
        };

        recognition.onerror = (e) => {
            if (e.error === "not-allowed") toast.error("Microphone permission denied");
            else if (e.error === "network") toast.error("Speech service blocked. Use Chrome or Edge");
            else toast.error("Speech error: " + e.error);
        };

        recognition.start();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white px-4 py-16">
            <div className="bg-white shadow-xl rounded-3xl p-6 sm:p-8 w-full max-w-2xl mx-auto text-center relative">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="absolute top-4 left-4 p-2 rounded-full bg-gray-200 text-gray-800 hover:bg-gray-300"
                >
                    <FaArrowLeft />
                </button>

                <h1 className="text-2xl sm:text-3xl font-bold text-gray-600 mb-6 flex items-center justify-center gap-2">
                    <img src={ai} alt="ai" className="w-8 h-8" />
                    Search With <span className="text-blue-500">AI</span>
                </h1>

                <div className="flex items-center bg-gray-700 rounded-full overflow-hidden shadow-lg w-full px-2">
                    <input
                        type="text"
                        className="flex-grow px-4 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none"
                        placeholder="What do you want to learn today?"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <button
                        onClick={handleRecommendations}
                        className="bg-white rounded-full p-2 ml-2"
                    >
                        <img src={ai} alt="search" className="w-5 h-5" />
                    </button>

                    <button
                        onClick={handleSearch}
                        className="bg-white rounded-full p-2 ml-2"
                    >
                        <IoMic size={22} className="text-gray-800" />
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 w-full">
                {recommendations.length === 0 ? (
                    <p className="text-center text-gray-400 text-lg">
                        No recommended courses found
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recommendations.map(course => (
                            <Card
                                key={course._id}
                                id={course._id}
                                title={course.title}
                                thumbnail={course.thumbnail}
                                category={course.category}
                                price={course.price}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default SearchWithAi;
