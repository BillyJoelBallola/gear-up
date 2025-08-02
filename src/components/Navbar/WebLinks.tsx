import { BsFillGrid3X3GapFill } from "react-icons/bs";
import { HiChevronDown } from "react-icons/hi";
import { LuSearch } from "react-icons/lu";
import ActionButton from "../ActionButton";

function WebLinks() {
  return (
    <>
      <div className="hidden md:flex items-center gap-4">
        <button className="cursor-pointer text-sm text-neutral-600">
          Home
        </button>
        <button className="cursor-pointer flex items-center text-sm gap-1 text-neutral-600">
          About
          <HiChevronDown className="size-5" />
        </button>
        <button className="cursor-pointer flex items-center text-sm gap-1 text-neutral-600">
          Service
          <HiChevronDown className="size-5" />
        </button>
        <button className="cursor-pointer flex items-center text-sm gap-1 text-neutral-600">
          Portfolio
          <HiChevronDown className="size-5" />
        </button>
      </div>
      <div className="hidden md:flex items-center gap-4">
        <button className="cursor-pointer text-neutral-600">
          <LuSearch />
        </button>
        <button className="cursor-pointer text-neutral-600">
          <BsFillGrid3X3GapFill />
        </button>
        <ActionButton type="gray">Get a Quote</ActionButton>
      </div>
    </>
  );
}

export default WebLinks;
