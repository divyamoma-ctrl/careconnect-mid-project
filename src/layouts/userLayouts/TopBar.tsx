
import { Mail } from "lucide-react";
import { NavLink } from "react-router-dom";

const TopBar = () => {
  return (
    // <div className="hidden bg-black text-white md:block">
    <div className="hidden bg-black text-white lg:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-sm">

        {/* Left Side */}
        <div className="flex items-center">

          <NavLink
            to="/emergency-help"
            className="flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-1.5 font-semibold text-black transition hover:bg-yellow-300"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-600 opacity-75"></span>

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600"></span>
            </span>

            Get Help Now
          </NavLink>

          <NavLink
            to="/contact"
            className="ml-6 flex items-center gap-1.5 hover:text-blue-400"
          >
            Contact Us
            <Mail size={15} strokeWidth={1.5} />
          </NavLink>

        </div>
      </div>
    </div>
  );
};

export default TopBar;
