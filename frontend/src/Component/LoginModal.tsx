import { useState } from "react";
import { FaUserLock, FaXmark } from "react-icons/fa6";

const LoginModal = () => {
  const [close, setClose] = useState(false);

  return (
    <div className={ close ? "hidden" : "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"}>
      {/* Modal Card Start */}
      <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl p-8 flex flex-col items-center text-center relative">
        <button className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 transition-colors">
          <FaXmark className="text-lg" />
        </button>

        <div className="w-16 h-16 rounded-full bg-[#1F108E]/10 flex items-center justify-center mb-5">
          <FaUserLock className="text-[#1F108E] text-2xl" />
        </div>

        <h2 className="text-xl font-bold text-zinc-900 mb-2">Login Required</h2>
        <p className="text-sm text-zinc-500 leading-relaxed mb-8">
          You have to login first to continue with this action.
        </p>

        <div className="flex flex-col gap-3 w-full">
          <button className="w-full bg-[#1F108E] text-white py-3 rounded-lg text-sm font-bold hover:bg-[#3730A3] transition-colors">
            Login
          </button>
          <button
            onClick={() => setClose(true)}
            className="w-full bg-white border border-zinc-200 text-zinc-600 py-3 rounded-lg text-sm font-bold hover:bg-zinc-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
      {/* Modal Card End */}
    </div>
  );
};

export default LoginModal;
