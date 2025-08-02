import SectionHeader from "../../SectionHeader";
import ServiceCard from "./ServiceCard";

function Services() {
  return (
    <section className="side-margin py-14 space-y-10 md:space-y-16">
      <SectionHeader
        title="Our Services"
        subTitle="Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores nam accusantium sed similique atque dolore!"
      />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        <ServiceCard
          title="Auto Towing"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa magni asperiores perspiciatis! Corrupti error aliquid velit ratione tenetur! Praesentium, delectus!"
          imgURL="https://cdn.pixabay.com/photo/2021/08/24/07/21/car-transporter-6569783_1280.jpg"
        />
        <ServiceCard
          title="Diagnostic"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa magni asperiores perspiciatis! Corrupti error aliquid velit ratione tenetur! Praesentium, delectus!"
          imgURL="https://cdn.pixabay.com/photo/2018/07/01/20/01/dashboard-3510327_1280.jpg"
        />
        <ServiceCard
          title="Upgrade"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa magni asperiores perspiciatis! Corrupti error aliquid velit ratione tenetur! Praesentium, delectus!"
          imgURL="https://cdn.pixabay.com/photo/2016/10/18/09/08/brake-disc-1749633_1280.jpg"
        />
      </div>
    </section>
  );
}

export default Services;
