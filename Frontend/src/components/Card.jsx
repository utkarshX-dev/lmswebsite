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
      onClick={() => navigate(`/view-course/${id}`)}
      className="
        w-full max-w-sm
        bg-white rounded-2xl
        border border-gray-200
        shadow-sm hover:shadow-lg
        transition-all duration-300
        cursor-pointer
        flex flex-col
      "
    >
      {/* ✅ Image Section (ROUNDED ALWAYS) */}
      <div className="w-full aspect-video bg-gray-100 overflow-hidden rounded-t-2xl">
        <img
          src={thumbnail}
          alt="course_thumbnail"
          className="w-full h-full object-contain block"
        />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 line-clamp-2">
          {title}
        </h2>

        <span className="mt-2 w-fit px-3 py-1 bg-gray-100 rounded-full text-gray-700 capitalize text-xs sm:text-sm">
          {category}
        </span>

        <div className="flex-grow" />

        <div className="flex justify-between items-center mt-4">
          <span className="font-semibold text-gray-900 text-lg sm:text-xl">
            ₹{price}
          </span>

          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <FaStar className="text-yellow-500" /> 5
            </span>

            <button
              onClick={handleShare}
              title="Share course"
              className="hover:text-black transition"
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
