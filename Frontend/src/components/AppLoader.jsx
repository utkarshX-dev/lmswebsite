import { PacmanLoader } from "react-spinners";

function AppLoader() {
  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <PacmanLoader color="#000000" size={25} speedMultiplier={1.2} />
        <p className="text-sm text-gray-600 tracking-wide">
          Loading…
        </p>
      </div>
    </div>
  );
}

export default AppLoader;
