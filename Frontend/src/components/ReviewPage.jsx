import { useSelector } from "react-redux";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

function ReviewPage() {
  const { reviewData } = useSelector((state) => state.review);

  const topReviews = reviewData.slice(0, 6);
  if (topReviews.length === 0) return null;

  return (
    <div className="w-full bg-gray-50 py-12 px-4">
      <h2 className="text-3xl font-bold text-center mb-10">
        What Our Students Say
      </h2>

      <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {topReviews.map((review) => (
          <div
            key={review._id}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition flex flex-col h-full"
          >
            {/* Quote icon */}
            <FaQuoteLeft className="text-gray-300 text-2xl mb-4" />

            {/* Review text */}
            <p className="text-gray-700 text-sm mb-4 line-clamp-4">
              {review.comment}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  className={`text-sm ${
                    star <= review.rating
                      ? "text-yellow-500"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Student name always at bottom */}
            <p className="font-semibold text-gray-900 mt-auto">
              By {review.user?.name || "Anonymous"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReviewPage;
