import { useEffect, useMemo, useState } from "react";
import {
  DataTable,
  MultiSelect,
  Pagination,
  SearchInput,
  Loading,
} from "../common";
import { AddNewProduct } from "../AddNewProduct";
import { useMutation, useQuery } from "@apollo/client/react";
import { GET_CATEGORIES, GET_PRODUCTS } from "../../graphql/queries";
import { useDebounce } from "../../hooks/useDebounce";

import { DELETE_PRODUCT } from "../../graphql/mutations";
import type {
  DeleteProductData,
  GetCategoriesData,
  GetProductsData,
} from "../../constant/types";
import { productColumns } from "./productColumns";

const ITEMS_PER_PAGE = 10;

export const ProductDataTable = () => {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const debouncedSearch = useDebounce(search, 500);

  const { loading: productsLoading, data: products } =
    useQuery<GetProductsData>(GET_PRODUCTS, {
      variables: {
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        search: debouncedSearch || undefined,
        categoryIds:
          selectedCategories.length > 0 ? selectedCategories : undefined,
      },
      fetchPolicy: "cache-and-network",
      notifyOnNetworkStatusChange: true,
    });

  const { loading: categoriesLoading, data: categories } =
    useQuery<GetCategoriesData>(GET_CATEGORIES);

  const [deleteProduct, { loading: deleteProductLoading }] =
    useMutation<DeleteProductData>(DELETE_PRODUCT, {
      refetchQueries: [
        {
          query: GET_PRODUCTS,
          variables: {
            page: currentPage,
            limit: ITEMS_PER_PAGE,
            search: debouncedSearch || undefined,
            categoryIds:
              selectedCategories.length > 0 ? selectedCategories : undefined,
          },
        },
      ],
      onCompleted: (data) => {
        console.log(data);
      },
      onError: (error) => {
        console.log(error);
      },
    });

  const handleDeleteProduct = (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct({ variables: { id } });
    }
  };

  const categoryOptions = useMemo(() => {
    return (
      categories?.getCategories?.categories?.map((category) => ({
        value: category.id,
        label: category.name,
      })) || []
    );
  }, [categories]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedCategories]);

  const isLoading = productsLoading || categoriesLoading;

  if (isLoading) return <Loading />;

  const totalPages = products?.getProducts?.totalPages || 1;
  const totalItems = products?.getProducts?.totalProducts || 0;
  const productList = products?.getProducts?.products || [];

  return (
    <div className="flex flex-col gap-5 p-6 min-h-screen">
      <div className="flex justify-between items-center">
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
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
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Product
        </button>
        <div className="flex gap-2">
          <SearchInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <MultiSelect
            options={categoryOptions}
            value={selectedCategories}
            onChange={setSelectedCategories}
            placeholder="Select categories"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <DataTable
          columns={productColumns(handleDeleteProduct, deleteProductLoading)}
          data={productList}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={ITEMS_PER_PAGE}
          totalItems={totalItems}
        />
      </div>

      <AddNewProduct
        isAddModalOpen={isAddModalOpen}
        setIsAddModalOpen={setIsAddModalOpen}
        categoryOptions={categoryOptions}
        queryVariables={{
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          search: debouncedSearch || undefined,
          categoryIds:
            selectedCategories.length > 0 ? selectedCategories : undefined,
        }}
      />
    </div>
  );
};
