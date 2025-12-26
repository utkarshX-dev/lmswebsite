import {
  FaBookOpen,
  FaInfinity,
  FaRupeeSign,
  FaHeadset,
  FaUsers,
} from "react-icons/fa";

function Logos() {
  return (
    <div className="w-full px-4 md:mb-12">
      <div
        className="
          max-w-7xl mx-auto
          grid gap-4
          grid-cols-2
          sm:grid-cols-3
          lg:grid-cols-5
        "
      >
        <Tag icon={<FaBookOpen />} text="21k+ Online Courses" />
        <Tag icon={<FaInfinity />} text="Lifetime Access" />
        <Tag icon={<FaRupeeSign />} text="Value For Money" />
        <Tag icon={<FaHeadset />} text="Instant Doubt Solving" />
        <Tag icon={<FaUsers />} text="24 x 7 Community Support" />
      </div>
    </div>
  );
}

function Tag({ icon, text }) {
  return (
    <div
      className="
        w-full
        flex items-center justify-center gap-2
        px-3 sm:px-4 py-3
        rounded-3xl
        bg-gray-200
        text-[#03394b]
        cursor-pointer
        transition-all
        hover:shadow-md hover:-translate-y-[1px]
        text-sm sm:text-base
        text-center
      "
    >
      <span className="w-6 h-6 flex items-center justify-center shrink-0">
        {icon}
      </span>
      <span className="leading-tight">
        {text}
      </span>
    </div>
  );
}

export default Logos;
