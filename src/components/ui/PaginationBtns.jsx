import useOutsideClick from "@/hooks/useOutsideClick";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaAngleDown, FaAngleLeft, FaAngleRight } from "react-icons/fa6";

const btnStyle = `
w-7.5 h-7.5 rounded-sm border border-border flex-center text-black-lite
`;

const PaginationBtns = ({
  sortedProducts,
  setDisplayProducts,
  defaultRowsNumber = 5,

}) => {
  const dorpDownListRef = useRef(null);
  const [dropDown, setDropDown] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsNumber, setRowsNumber] = useState(defaultRowsNumber);

  const totalPages = useMemo(() => {
    if (!sortedProducts || sortedProducts.length === 0) return 1;
    return Math.ceil(sortedProducts.length / rowsNumber);
  }, [sortedProducts, rowsNumber]);

  const paginationData = useMemo(() => {
    if (!sortedProducts) return [1];

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage > 3 && currentPage <= totalPages - 3) {
      return ["dot", currentPage - 1, currentPage, currentPage + 1, "dot"];
    }

    if (currentPage > 3 && currentPage > totalPages - 3) {
      return [1, "dot", totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, 2, 3, "dot", totalPages];
  }, [currentPage, sortedProducts, totalPages]);

  // Reset to page 1 whenever the sorted list changes
  useEffect(() => {
    setCurrentPage(1);
  }, [sortedProducts]);

  // Slice and update displayed products when page, page size, or data changes
  useEffect(() => {
    if (!sortedProducts) return;
    const end = currentPage * rowsNumber;
    const start = end - rowsNumber;
    const products = sortedProducts.slice(start, end);

    setDisplayProducts(products);
  }, [currentPage, rowsNumber, sortedProducts, setDisplayProducts]);

  useOutsideClick(dorpDownListRef, () => setDropDown(false));

  return (
    <div className="mt-10 flex-between flex-wrap gap-5 w-full text-sm relative">
      {/* Pagination Controls Btns */}
      <div className="pagination-btns flex-center gap-2.5">
        <button
          type="button"
          className={`${btnStyle} ${
            currentPage <= 1 ? "text-gray! bg-gray-50 cursor-auto!" : ""
          }`}
          onClick={() => {
            if (currentPage > 1) {
              setCurrentPage((prev) => prev - 1);
            }
          }}
        >
          <FaAngleLeft />
        </button>

        {paginationData?.map((btn, index) => {
          if (btn === "dot") {
            return (
              <button type="button" key={index} className={btnStyle}>
                <span>...</span>
              </button>
            );
          }

          return (
            <button
              type="button"
              onClick={() => setCurrentPage(btn)}
              key={index}
              className={`${btnStyle} ${
                currentPage === btn ? "border-orange text-white bg-orange" : ""
              }`}
            >
              <span>{btn}</span>
            </button>
          );
        })}

        <button
          type="button"
          className={`${btnStyle} ${
            currentPage >= totalPages
              ? "text-gray! bg-gray-50 cursor-auto!"
              : ""
          }`}
          onClick={() => {
            if (currentPage < totalPages) {
              setCurrentPage((prev) => prev + 1);
            }
          }}
        >
          <FaAngleRight />
        </button>
      </div>

      {/* Products Number Per Views */}
      <div className="flex-start gap-2.5">
        <p>Products Per View</p>
        <div
          ref={dorpDownListRef}
          className="flex-center gap-1.5 border border-border rounded-sm p-1.5 w-16.5 relative cursor-pointer"
          onClick={() => setDropDown((prev) => !prev)}
        >
          <span>{rowsNumber}</span>
          <FaAngleDown />
          {dropDown && (
            <div
              className="absolute left-0 bottom-full flex-center-col cursor-pointer
                       bg-white p-1.5 rounded-sm w-full border border-border shadow-[0_0_3px_var(--color-gray-50)]"
            >
              {[5, 10, 20, 50].map((number) => (
                <span
                  key={number}
                  className="hover:bg-orange p-1 hover:text-white rounded-sm w-full text-center"
                  onClick={() => {
                    setRowsNumber(number);
                    setCurrentPage(1);
                  }}
                >
                  {number}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(PaginationBtns);
