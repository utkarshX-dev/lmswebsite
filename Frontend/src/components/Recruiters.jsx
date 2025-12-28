import r1 from "../assets/recruiters/recruiter1.png";
import r2 from "../assets/recruiters/recruiter2.png";
import r3 from "../assets/recruiters/recruiter3.png";
import r4 from "../assets/recruiters/recruiter4.png";
import r5 from "../assets/recruiters/recruiter5.png";
import r6 from "../assets/recruiters/recruiter6.png";
import r7 from "../assets/recruiters/recruiter7.png";
import r8 from "../assets/recruiters/recruiter8.svg";
import r9 from "../assets/recruiters/recruiter9.svg";
import r10 from "../assets/recruiters/recruiter10.svg";

const logos = [r1, r2, r3, r4, r5, r6, r7, r8, r9, r10];

export default function Recruiters() {
  return (
    <div className="w-full py-20 overflow-hidden bg-gray-50">
      <h2 className="text-3xl font-semibold text-center mb-10">
        Trusted by Companies That Hire Industry-Ready Talent
      </h2>

      <div className="relative w-full overflow-hidden">
        <div className="flex w-max gap-16 items-center animate-marquee">
          {logos.concat(logos).map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt="Recruiter"
              className="h-14 w-auto object-contain opacity-80 hover:opacity-100 transition"
            />
          ))}
        </div>
      </div>

      <div className="text-center mt-12 max-w-3xl mx-auto px-6">
        <p className="text-gray-600 text-lg">
          Our learners work at fast-growing startups, global tech companies,
          and innovation-driven organizations across the world.
        </p>
        <p className="mt-3 font-semibold text-blue-600">
          Learn Skills That Companies Actually Looking For
        </p>
      </div>

      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 25s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
