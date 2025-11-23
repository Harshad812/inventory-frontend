import type { Category, Product } from "../../constant/types";
import type { Column } from "../common";

export const productColumns = (
  deleteHandler: (id: string) => void,
  isDeleting: boolean
): Column<Product>[] => [
  { key: "productName", label: "Product Name " },
  {
    key: "categories",
    label: "Categories",
    render: (value) => (
      <div className="flex gap-1.5 flex-wrap">
        {Array.isArray(value) &&
          value?.map((category: Category, index: number) => (
            <span
              key={category.id || index}
              className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200"
            >
              {category.name}
            </span>
          ))}
      </div>
    ),
  },
  {
    key: "quantity",
    label: "Quantity",
  },
  {
    key: "actions",
    label: "Actions",
    render: (_, row) => (
      <div className="flex gap-1">
        <button
          onClick={() => deleteHandler(row.id)}
          disabled={isDeleting}
          className="p-1.5 text-slate-600 hover:text-red-600 hover:bg-slate-50 rounded transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Delete"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    ),
  },
];
