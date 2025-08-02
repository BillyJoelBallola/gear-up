import { FiPhoneCall } from "react-icons/fi";
import ActionButton from "../ActionButton";

function Header() {
  return (
    <header className="header-bg overflow-y-hidden flex flex-col items-center justify-center">
      <div className="absolute z-20 side-margin flex flex-col gap-8 items-center text-center">
        <h1 className="flex flex-col">
          <span
            data-aos="zoom-in"
            className="text-red-500 text-2xl md:text-4xl font-semibold font-header-cursive"
          >
            Fast, Honest, and Affordable Service
          </span>
          <span
            data-aos="zoom-in"
            className="text-neutral-50 text-4xl md:text-5xl font-bold font-header"
          >
            Repair Services Certified
          </span>
        </h1>
        <p data-aos="zoom-in" className="text-neutral-50">
          From routine maintenance to complex repairs, we keep your vehicle
          running smoothly. Our certified mechanics are committed to getting you
          back on the road safely—with no hidden fees and no hassle
        </p>

        <div className="grid md:grid-cols-2 gap-4 md:gap-8 mt-10">
          <ActionButton styleClass="py-3 px-4" type="red">
            Make Appointment
          </ActionButton>
          <div
            data-aos="zoom-in"
            className="flex items-center gap-4 text-neutral-50"
          >
            <FiPhoneCall className="size-8" />
            <div className="flex flex-col">
              <span className="font-header text-2xl tracking-wide">
                123 456 789 0
              </span>
              <span className="text-xs">24-HOUR EMERGENCY ASSISTANCE</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
