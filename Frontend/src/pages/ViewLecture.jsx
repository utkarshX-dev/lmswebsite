import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../App";
import {
  FaArrowLeft,
  FaUserTie,
  FaEnvelope,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaTag,
  FaSignal,
} from "react-icons/fa";

function ViewLecture() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const courseData = useSelector((state) => state.course).courseData;
  const selectedCourse = courseData?.find(
    (course) => course._id === courseId
  );

  const [creatorData, setCreatorData] = useState(null);
  const [selectedLecture, setSelectedLecture] = useState(null);

  useEffect(() => {
    if (!selectedCourse?.creator) return;

    const fetchCreator = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/course/creator/${selectedCourse.creator}`
        );
        setCreatorData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCreator();
  }, [selectedCourse?.creator]);

  const totalLectures = selectedCourse?.lectures?.length || 0;

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-2/3 bg-white rounded-2xl shadow-md p-6 border border-gray-200">
          <div className="mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-4 text-gray-800">
              <FaArrowLeft
                className="cursor-pointer"
                onClick={() => navigate("/")}
              />
              {selectedCourse?.title}
            </h2>

            <div className="mt-3 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-semibold bg-blue-100 text-blue-700 rounded-full">
                <FaTag />
                {selectedCourse?.category}
              </span>

              <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-semibold bg-purple-100 text-purple-700 rounded-full">
                <FaSignal />
                {selectedCourse?.level}
              </span>

              <span className="inline-flex items-center px-3 py-1 text-sm font-semibold bg-gray-100 text-gray-700 rounded-full">
                {totalLectures} Lectures
              </span>
            </div>
          </div>

          <div className="aspect-video bg-black rounded-xl overflow-hidden mb-4 border border-gray-300 flex items-center justify-center text-center px-6">
            {!selectedLecture && totalLectures > 0 && (
              <p className="text-gray-400 text-lg font-medium">
                Please select a lecture from the list to start learning.
              </p>
            )}

            {selectedLecture && !selectedLecture.videoUrl && (
              <p className="text-yellow-400 text-lg font-medium">
                Lecture not added yet. Please visit later.
              </p>
            )}

            {selectedLecture?.videoUrl && (
              <video
                src={selectedLecture.videoUrl}
                controls
                className="w-full h-full object-cover"
              />
            )}

            {totalLectures === 0 && (
              <p className="text-gray-400 text-lg font-medium">
                No lectures added yet.
              </p>
            )}
          </div>

          {selectedLecture && (
            <div className="mt-3 text-center space-y-2">
              <h2 className="text-xl font-semibold text-gray-800">
                {selectedLecture.lectureTitle}
              </h2>

              <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                <FaCalendarAlt />
                {new Date(
                  selectedLecture.updatedAt || selectedLecture.createdAt
                ).toLocaleDateString()}
              </p>
            </div>
          )}
        </div>

        <div className="w-full md:w-1/3 bg-white rounded-2xl shadow-md p-6 border border-gray-200 h-fit">
          <h2 className="text-xl font-bold mb-2 text-gray-800 text-center">
            All Lectures
          </h2>

          <p className="text-sm text-gray-500 text-center mb-4">
            Total Lectures: {totalLectures}
          </p>

          {totalLectures === 0 ? (
            <div className="text-center space-y-4">
              <p className="text-gray-500 font-medium">
                No lectures added yet.
              </p>

              <button
                onClick={() => navigate("/dashboard")}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Back to Courses
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3 mb-6">
                {selectedCourse.lectures.map((lecture, index) => (
                  <div
                    key={lecture._id}
                    className={`p-3 rounded-lg cursor-pointer border transition ${
                      selectedLecture?._id === lecture._id
                        ? "bg-blue-100 border-blue-500"
                        : "bg-gray-100 border-transparent hover:bg-gray-200"
                    }`}
                    onClick={() => setSelectedLecture(lecture)}
                  >
                    <h3 className="font-medium text-gray-800">
                      Lecture {index + 1}: {lecture.lectureTitle}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1">
                      {lecture.description}
                    </p>

                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                      <FaCalendarAlt />
                      {new Date(
                        lecture.updatedAt || lecture.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={() => navigate("/dashboard")}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Back to Courses
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {creatorData && (
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            About the Educator
          </h2>

          <div className="flex flex-col md:flex-row items-center gap-6">
            <img
              src={creatorData.photoURL}
              alt={creatorData.name}
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-500 shadow"
            />

            <div className="flex-1 text-center md:text-left space-y-3">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center justify-center md:justify-start gap-2">
                <FaUserTie className="text-blue-600" />
                {creatorData.name}
              </h3>

              <p className="text-sm text-gray-600 flex items-center justify-center md:justify-start gap-2">
                <FaChalkboardTeacher className="text-purple-600" />
                {creatorData.role?.toUpperCase()}
              </p>

              <p className="text-gray-700 text-sm">
                {creatorData.description ||
                  "Passionate educator sharing knowledge and experience."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600 mt-3">
                <span className="flex items-center gap-2">
                  <FaEnvelope className="text-red-500" />
                  {creatorData.email}
                </span>

                <span className="flex items-center gap-2">
                  <FaCalendarAlt className="text-green-600" />
                  Joined on{" "}
                  {new Date(creatorData.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewLecture;
