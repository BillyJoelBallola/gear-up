import SectionHeader from "../../SectionHeader";
import ProductCard from "./ProductCard";

function Products() {
  return (
    <section className="side-margin py-14 space-y-10 md:space-y-16">
      <SectionHeader
        title="Our Finest Products"
        subTitle="Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores nam accusantium sed similique atque dolore!"
      />
      <div className="grid gap-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <ProductCard />
          <ProductCard />
          <ProductCard styleClass="hidden md:flex" />
          <ProductCard styleClass="hidden md:flex" />
        </div>
        <div className="flex items-center justify-center gap-2">
          <div className="size-2 rounded-full bg-neutral-400" />
          <div className="size-3 rounded-full bg-red-500" />
          <div className="size-2 rounded-full bg-neutral-400" />
        </div>
      </div>
    </section>
  );
}

export default Products;
