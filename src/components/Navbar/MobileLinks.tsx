import { useState } from "react";
import { HiChevronDown } from "react-icons/hi";
import { IoClose, IoMenu } from "react-icons/io5";
import { LuSearch } from "react-icons/lu";
import ActionButton from "../ActionButton";

function MobileLinks() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <>
      <div className="flex md:hidden items-center gap-4">
        <button className="cursor-pointer text-neutral-600">
          <LuSearch />
        </button>
        <button
          className="cursor-pointer text-neutral-600"
          onClick={() => setIsNavOpen((cur) => !cur)}
        >
          {!isNavOpen ? (
            <IoMenu className="size-6" />
          ) : (
            <IoClose className="size-6" />
          )}
        </button>
      </div>

      <div
        className={`block md:hidden fixed top-12 right-0 z-50 w-64 p-4 bg-neutral-50 shadow-lg transition-transform duration-300 ease-in-out transform ${
          isNavOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          <button className="cursor-pointer flex items-center text-sm gap-1 text-neutral-600">
            Home <HiChevronDown className="size-5" />
          </button>
          <button className="cursor-pointer flex items-center text-sm gap-1 text-neutral-600">
            About <HiChevronDown className="size-5" />
          </button>
          <button className="cursor-pointer flex items-center text-sm gap-1 text-neutral-600">
            Service <HiChevronDown className="size-5" />
          </button>
          <button className="cursor-pointer flex items-center text-sm gap-1 text-neutral-600">
            Portfolio <HiChevronDown className="size-5" />
          </button>
          <ActionButton type="gray">Get a Quote</ActionButton>
        </div>
      </div>
    </>
  );
}

export default MobileLinks;
