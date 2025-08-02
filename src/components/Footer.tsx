import { AiOutlineYoutube } from "react-icons/ai";
import { IoLogoInstagram } from "react-icons/io5";
import { PiGearSixFill } from "react-icons/pi";
import { TiSocialFacebook } from "react-icons/ti";

function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-50">
      <div className="side-margin grid md:grid-cols-2 lg:grid-cols-5 gap-8 py-16">
        <div className="space-y-4 md:col-span-2 flex flex-col items-center md:items-start">
          <a href="/" className="flex items-center gap-2">
            <div className="border-2 border-neutral-50 rounded-full p-0.5">
              <PiGearSixFill className="text-2xl" />
            </div>
            <span className="text-3xl font-bold">GearUp</span>
          </a>
          <p className="text-sm text-center md:text-left">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed
            mollitia adipisci tenetur sit libero ex.
          </p>
          <div className="flex items-center gap-4">
            <button className="bg-neutral-50 rounded-full p-2">
              <TiSocialFacebook className="text-neutral-900 size-5" />
            </button>
            <button className="bg-neutral-50 rounded-full p-2">
              <AiOutlineYoutube className="text-neutral-900 size-5" />
            </button>
            <button className="bg-neutral-50 rounded-full p-2">
              <IoLogoInstagram className="text-neutral-900 size-5" />
            </button>
          </div>
        </div>

        <div className="text-center md:text-left space-y-4">
          <h5 className="font-semibold">Company</h5>
          <div className="grid gap-2 text-sm">
            <a href="/">Home</a>
            <a href="/">About Us</a>
            <a href="/">Services</a>
            <a href="/">Projects</a>
          </div>
        </div>

        <div className="text-center md:text-left space-y-4">
          <h5 className="font-semibold">Help</h5>
          <div className="grid gap-2 text-sm">
            <a href="/">Customer Support</a>
            <a href="/">How it Works</a>
            <a href="/">Terms & Conditions</a>
            <a href="/">Privacy Policy</a>
          </div>
        </div>

        <div className="text-center md:text-left space-y-4">
          <h5 className="font-semibold">Subscribe To Newsletter</h5>
          <form className="grid gap-2 text-sm">
            <input
              type="text"
              className="text-xs p-2 bg-neutral-50 text-neutral-600"
              placeholder="Enter your email..."
            />
            <button className="text-xs py-2 px-4 md:w-fit border border-neutral-50">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
