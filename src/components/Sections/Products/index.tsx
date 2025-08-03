import { useEffect, useState } from "react";
import SectionHeader from "../../SectionHeader";
import ProductCard from "./ProductCard";

const Pagination = ({
  postsPerPage,
  totalPosts,
  setCurrentPage,
  currentPage,
}: {
  postsPerPage: number;
  totalPosts: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
}) => {
  const pageNumbers = [];

  for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
    pageNumbers.push(i);
  }

  const paginate = (
    pageNumber: number,
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    e.preventDefault();
    setCurrentPage(pageNumber);
  };

  return (
    <nav>
      <ul className="pagination flex items-center gap-4">
        {pageNumbers.map((number) => (
          <li
            key={number}
            className={`page-item ${currentPage === number ? "active" : ""}`}
          >
            <a
              onClick={(e) => paginate(number, e)}
              href="!#"
              className="page-link"
            >
              {number}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

function Products() {
  const [items] = useState(Array(10).fill(1));
  const [currentPage, setCurrentPage] = useState(1);

  const [itemPerPage] = useState(4);
  const pageNumbers = [];

  const indexOfLastPost = currentPage * itemPerPage;
  const indexOfFirstPost = indexOfLastPost - itemPerPage;
  const currentItem = items.slice(indexOfFirstPost, indexOfLastPost);

  for (let i = 1; i <= Math.ceil(items.length / itemPerPage); i++) {
    pageNumbers.push(i);
  }

  const paginate = (
    pageNumber: number,
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    setCurrentPage(pageNumber);
  };

  return (
    <section className="side-margin py-14 space-y-10 md:space-y-16">
      <SectionHeader
        title="Our Finest Products"
        subTitle="Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores nam accusantium sed similique atque dolore!"
      />
      <div className="grid gap-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {currentItem.map((_, idx) => (
            <ProductCard key={idx} />
          ))}
        </div>
        <div className="flex items-center justify-center gap-2">
          {pageNumbers.map((num) => (
            <button
              onClick={(e) => paginate(num, e)}
              className={`${
                currentPage === num
                  ? "size-3 bg-red-500"
                  : "size-2 bg-neutral-400"
              } rounded-full cursor-pointer`}
              key={num}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
