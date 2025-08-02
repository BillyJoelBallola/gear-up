function SectionHeader({
  title,
  subTitle,
}: {
  title: string;
  subTitle?: string;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <h2 data-aos="zoom-in" className="text-2xl md:text-4xl font-bold">
        {title}
      </h2>
      <p data-aos="zoom-in" className="md:w-xl text-sm text-neutral-600">
        {subTitle}
      </p>
    </div>
  );
}

export default SectionHeader;
