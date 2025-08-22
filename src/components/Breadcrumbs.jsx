import React from "react";
import { useNavigate } from "react-router-dom";

export default function Breadcrumbs({ items, separator = ">" }) {
  const navigate = useNavigate();

  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex items-center flex-wrap gap-2">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <div key={idx} className="flex items-center gap-2">
            <button
              type="button"
              disabled={isLast || !item.onClick}
              onClick={item.onClick}
              className={`text-orange-500 ${
                isLast ? "cursor-default opacity-100" : "hover:underline"
              } disabled:cursor-default disabled:opacity-100`}
            >
              {item.label}
            </button>
            {!isLast && (
              <span className="text-orange-500 mx-1" aria-hidden="true">
                {separator}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
