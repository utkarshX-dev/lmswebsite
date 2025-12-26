import { FaStar, FaShareAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Card({ thumbnail, title, category, price, id }) {
  const navigate = useNavigate();

  const handleShare = (e) => {
    e.stopPropagation();

    const shareUrl = `${window.location.origin}/view-course/${id}`;

    if (navigator.share) {
      navigator.share({
        title,
        text: `Check out this course: ${title}`,
        url: shareUrl,
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("Course link copied!");
    }
  };

  return (
    <div
      className="max-w-sm w-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-300 cursor-pointer"
      onClick={() => navigate(`/view-course/${id}`)}
    >
      <img
        src={thumbnail}
        alt="course_thumbnail"
        className="w-full h-48 object-cover"
      />

      <div className="p-5 space-y-2">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>

        <span className="inline-block px-2 py-0.5 bg-gray-100 rounded-full text-gray-700 capitalize text-sm">
          {category}
        </span>

        <div className="flex justify-between items-center text-sm text-gray-600 mt-3">
          <span className="font-semibold text-gray-900 text-base">
            ₹{price}
          </span>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-gray-700">
              <FaStar className="text-yellow-500" />5
            </span>

            <button
              className="flex items-center gap-1 text-gray-600 hover:text-black transition"
              title="Share course"
              onClick={handleShare}
            >
              <FaShareAlt />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
