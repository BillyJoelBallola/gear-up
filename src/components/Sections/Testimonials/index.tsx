import SectionHeader from "../../SectionHeader";
import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  return (
    <section className="side-margin py-14 space-y-10 md:space-y-16">
      <SectionHeader
        title="What Our Clients Says"
        subTitle="Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores nam accusantium sed similique atque dolore!"
      />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        <TestimonialCard />
        <TestimonialCard />
        <TestimonialCard />
      </div>
    </section>
  );
}

export default Testimonials;
