import SectionHeader from "../SectionHeader";

function Gallery() {
  return (
    <section className="side-margin py-14 space-y-10 md:space-y-16">
      <SectionHeader title="Gallery" />
      <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
        <div
          data-aos="zoom-in"
          className="md:col-span-3 h-44 md:h-52 overflow-hidden"
        >
          <img
            className="size-full object-cover"
            src="https://cdn.pixabay.com/photo/2023/08/26/09/20/ai-generated-8214510_1280.jpg"
            alt="gallery-img"
          />
        </div>
        <div
          data-aos="zoom-in"
          className="md:col-span-2 h-44 md:h-52 overflow-hidden"
        >
          <img
            className="size-full object-cover"
            src="https://cdn.pixabay.com/photo/2018/09/20/22/23/auto-repair-3691962_960_720.jpg"
            alt="gallery-img"
          />
        </div>
        <div
          data-aos="zoom-in"
          className="md:col-span-2 h-44 md:h-52 overflow-hidden"
        >
          <img
            className="size-full object-cover"
            src="https://cdn.pixabay.com/photo/2015/10/07/03/57/cars-975634_1280.jpg"
            alt="gallery-img"
          />
        </div>
        <div
          data-aos="zoom-in"
          className="md:col-span-2 h-44 md:h-52 overflow-hidden"
        >
          <img
            className="size-full object-cover"
            src="https://cdn.pixabay.com/photo/2022/11/26/08/31/car-7617458_1280.jpg"
            alt="gallery-img"
          />
        </div>
        <div
          data-aos="zoom-in"
          className="md:col-span-2 h-44 md:h-52 overflow-hidden"
        >
          <img
            className="size-full object-cover"
            src="https://cdn.pixabay.com/photo/2017/04/28/04/51/car-mechanic-2267350_1280.jpg"
            alt="gallery-img"
          />
        </div>
        <div
          data-aos="zoom-in"
          className="md:col-span-3 h-44 md:h-52 overflow-hidden"
        >
          <img
            className="size-full object-cover"
            src="https://cdn.pixabay.com/photo/2017/09/21/19/57/car-engine-2773263_1280.jpg"
            alt="gallery-img"
          />
        </div>
      </div>
    </section>
  );
}

export default Gallery;
