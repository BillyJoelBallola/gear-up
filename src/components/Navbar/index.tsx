import { PiGearSixFill } from "react-icons/pi";
import WebLinks from "./WebLinks";
import MobileLinks from "./MobileLinks";

function Navbar() {
  return (
    <nav className="fixed z-50 top-0 w-full bg-neutral-50 border-b border-b-neutral-100 shadow-md">
      <div className="flex items-center justify-between py-4 side-margin">
        <a href="/" className="flex items-center gap-1">
          <div className="border-2 border-neutral-900 rounded-full p-0.5">
            <PiGearSixFill className="text-red-500" />
          </div>
          <span className="text-lg font-bold -mb-0.5">GearUp</span>
        </a>
        <WebLinks />
        <MobileLinks />
      </div>
    </nav>
  );
}

export default Navbar;
