import ActionButton from "../../ActionButton";

function ServiceCard({
  title,
  description,
  imgURL,
}: {
  title: string;
  description: string;
  imgURL: string;
}) {
  return (
    <div
      data-aos="zoom-in"
      className="border border-neutral-200 bg-neutral-50 shadow-sm"
    >
      <div className="relative overflow-hidden h-40 md:h-64">
        <img
          className="size-full object-cover"
          src={imgURL}
          alt="towing-cars"
        />
        <div className="absolute z-10 bottom-0 left-2 self-center bg-neutral-50 py-2 px-4">
          <h3 className="text-neutral-600 font-semibold">{title}</h3>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <p className="text-sm text-neutral-600">{description}</p>
        <ActionButton>Read more</ActionButton>
      </div>
    </div>
  );
}

export default ServiceCard;
