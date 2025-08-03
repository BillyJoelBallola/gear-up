import { IoMdQuote } from "react-icons/io";

function TestimonialCard() {
  return (
    <div
      data-aos="zoom-in"
      className="border border-neutral-300 flex flex-col gap-8 p-4"
    >
      <div className="space-y-2">
        <IoMdQuote className="size-8 text-neutral-600" />
        <p className="text-neutral-600">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellendus,
          aperiam ad! Nihil praesentium, minus soluta maxime omnis nobis
          provident quibusdam.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="size-9 rounded-full overflow-hidden">
          <img
            className="size-full object-cover"
            src="https://picsum.photos/50/50"
            alt="user-img"
          />
        </div>
        <div className="-space-y-2">
          <h4 className="font-semibold">Michael M. Brown</h4>
          <span className="text-xs text-neutral-600">Santa Cruz, CA</span>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
