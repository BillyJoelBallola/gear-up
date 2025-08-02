import type { IActionButton } from "../types/components.types";

function ActionButton({ children, type, styleClass }: IActionButton) {
  const btnClass =
    type === "gray"
      ? "bg-neutral-700 text-neutral-50 hover:bg-neutral-500"
      : type === "red"
      ? "bg-red-500 text-neutral-50 hover:bg-red-600"
      : type === undefined
      ? "text-neutral-600 border border-neutral-500 bg-transparent hover:bg-neutral-200"
      : "";

  return (
    <button
      data-aos="zoom-in"
      className={`cursor-pointer text-sm px-2 py-1 duration-150 ease-in-out ${btnClass} ${styleClass}`}
    >
      {children}
    </button>
  );
}

export default ActionButton;
