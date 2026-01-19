import { FaArrowLeft } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { setLectureData } from "../../redux/lectureSlice";
import { ClipLoader } from "react-spinners";
import { serverUrl } from "../../App";

function EditLecture() {
    const { lectureId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const lectureData = useSelector((state) => state.lecture.lectureData);
    const selectedLecture = lectureData.find(l => l._id === lectureId);

    const [lectureTitle, setLectureTitle] = useState("");
    const [videoFile, setVideoFile] = useState(null);
    const [isPreviewFree, setIsPreviewFree] = useState(false);
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);

    useEffect(() => {
        if (selectedLecture) {
            setLectureTitle(selectedLecture.lectureTitle || "");
            setIsPreviewFree(selectedLecture.isPreviewFree || false);
            setPageLoading(false);
        }
    }, [selectedLecture]);

    const handleEditLecture = async () => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("lectureTitle", lectureTitle);
            if (videoFile) formData.append("videoUrl", videoFile);
            formData.append("isPreviewFree", isPreviewFree);

            const res = await axios.post(
                `${serverUrl}/course/editLecture/${lectureId}`,
                formData,
                { withCredentials: true }
            );

            const updatedLectures = lectureData.map(l =>
                l._id === lectureId ? res.data : l
            );

            dispatch(setLectureData(updatedLectures));
            toast.success("Lecture updated successfully");
            navigate("/dashboard");
        } catch {
            toast.error("Failed to update lecture");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteLecture = async () => {
        try {
            setLoading(true);

            await axios.delete(
                `${serverUrl}/course/removeLecture/${lectureId}`,
                { withCredentials: true }
            );

            toast.success("Lecture deleted successfully");

            navigate("/dashboard");

            setTimeout(() => {
                dispatch(
                    setLectureData(lectureData.filter(l => l._id !== lectureId))
                );
            }, 0);

        } catch {
            toast.error("Failed to delete lecture");
        } finally {
            setLoading(false);
        }
    };


    if (!selectedLecture && !pageLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Lecture not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
            <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-8 space-y-6">

                <div className="flex items-center gap-4">
                    <FaArrowLeft
                        className="cursor-pointer text-gray-600"
                        onClick={() => navigate("/dashboard")}
                    />
                    <h2 className="text-xl font-semibold">Edit Lecture</h2>
                </div>

                <button
                    onClick={handleDeleteLecture}
                    disabled={loading}
                    className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700"
                >
                    Delete Lecture
                </button>

                <div>
                    <label className="block text-sm font-medium mb-1">
                        Lecture Title
                    </label>
                    <input
                        type="text"
                        className="w-full border border-gray-400 rounded-md px-4 py-2 focus:ring-2 focus:ring-black"
                        value={lectureTitle}
                        onChange={(e) => setLectureTitle(e.target.value)}
                    />
                </div>

                {/* ===== CURRENT VIDEO SECTION ===== */}
                <div className="space-y-2">
                    <label className="block text-sm font-medium">
                        Current Lecture Video
                    </label>

                    {selectedLecture.videoUrl ? (
                        <div className="space-y-2">
                            <video
                                src={selectedLecture.videoUrl}
                                controls
                                className="w-full rounded-md border"
                            />
                            <a
                                href={selectedLecture.videoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-600 text-sm underline"
                            >
                                View Lecture in new tab
                            </a>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">
                            No video has been uploaded till now
                        </p>
                    )}
                </div>

                {/* ===== UPLOAD NEW VIDEO (ALWAYS VISIBLE) ===== */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Upload / Replace Lecture Video
                    </label>
                    <input
                        type="file"
                        accept="video/*"
                        className="w-full border border-gray-400 rounded-md px-4 py-2 file:border-0 file:bg-gray-700 file:text-white file:px-4 file:py-2 file:rounded-md cursor-pointer"
                        onChange={(e) => setVideoFile(e.target.files[0])}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={isPreviewFree}
                        onChange={() => setIsPreviewFree(p => !p)}
                    />
                    <span className="text-sm">Make this lecture public</span>
                </div>

                <button
                    onClick={handleEditLecture}
                    disabled={loading}
                    className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800"
                >
                    {loading ? <ClipLoader size={20} color="#fff" /> : "Save Changes"}
                </button>

            </div>
        </div>
    );
}

export default EditLecture;
