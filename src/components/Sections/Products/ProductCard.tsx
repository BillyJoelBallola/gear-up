import ActionButton from "../../ActionButton";

function ProductCard({ styleClass }: { styleClass?: string }) {
  return (
    <div
      data-aos="zoom-in"
      className={`border flex flex-col gap-2 border-neutral-300 p-4 ${styleClass}`}
    >
      <div className="w-20 md:w-28 aspect-auto mx-auto">
        <img
          className="size-full rounded-full"
          src="https://as2.ftcdn.net/v2/jpg/14/33/79/73/1000_F_1433797383_wfn2kKx8Z9GR07zq36V6s9HgjU6xWRXe.webp"
          alt="product-img"
        />
      </div>
      <div className="text-center">
        <h3 className="text-sm font-semibold">Break Caliper</h3>
        <span className="text-xl font-semibold">$200</span>
      </div>
      <div className="flex justify-center">
        <ActionButton styleClass="w-fit py-0.5 px-1">Add to cart</ActionButton>
      </div>
    </div>
  );
}

export default ProductCard;
