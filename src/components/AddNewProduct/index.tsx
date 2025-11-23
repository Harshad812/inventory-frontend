import { useFormik } from "formik";
import { Modal, MultiSelect, Input, Textarea } from "../common";
import { ProductConstants } from "../../constant";
import { useMutation } from "@apollo/client/react";
import { CREATE_PRODUCT } from "../../graphql/mutations";
import { GET_PRODUCTS } from "../../graphql/queries";

interface ProductFormValues {
  productName: string;
  quantity: number;
  description: string;
  categories: string[];
}

interface QueryVariables {
  page: number;
  limit: number;
  search?: string;
  categoryIds?: string[];
}

interface AddNewProductProps {
  isAddModalOpen: boolean;
  setIsAddModalOpen: (isOpen: boolean) => void;
  categoryOptions: { value: string; label: string }[];
  queryVariables: QueryVariables;
}

const { ProductValidationSchema, ProductInitialValues } = ProductConstants;

export const AddNewProduct = ({
  isAddModalOpen,
  setIsAddModalOpen,
  categoryOptions,
  queryVariables,
}: AddNewProductProps) => {
  const [addProduct, { loading: addProductLoading }] = useMutation(
    CREATE_PRODUCT,
    {
      refetchQueries: [
        {
          query: GET_PRODUCTS,
          variables: queryVariables,
        },
      ],
      awaitRefetchQueries: true,
      onCompleted: (data) => {
        setIsAddModalOpen(false);
      },
      onError: (error) => {
        console.log("Error adding product:", error);
      },
    }
  );

  const formik = useFormik<ProductFormValues>({
    initialValues: ProductInitialValues,
    validationSchema: ProductValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await addProduct({
          variables: {
            productName: values.productName,
            quantity: values.quantity,
            description: values.description,
            categoryIds: values.categories,
          },
        });
        resetForm();
      } catch (error) {
        console.log(error);
      }
    },
  });

  const handleClose = () => {
    formik.resetForm();
    setIsAddModalOpen(false);
  };

  return (
    <Modal
      isOpen={isAddModalOpen}
      onClose={handleClose}
      title="Add New Product"
      size="md"
      footer={
        <>
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-slate-700 hover:bg-slate-100 text-sm font-medium rounded-lg border border-slate-300 transition-colors duration-150"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => formik.handleSubmit()}
            disabled={addProductLoading}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {addProductLoading ? "Adding..." : "Add Product"}
          </button>
        </>
      }
    >
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <Input
          formik={formik}
          name="productName"
          label="Product Name"
          type="text"
          placeholder="Enter product name"
        />
        <Input
          formik={formik}
          name="quantity"
          label="Quantity"
          type="number"
          placeholder="Enter quantity"
        />
        <Textarea
          formik={formik}
          name="description"
          label="Description"
          placeholder="Enter product description"
          rows={3}
        />
        <div>
          <label
            htmlFor="categories"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Categories
          </label>
          <MultiSelect
            options={categoryOptions}
            value={formik.values.categories}
            onChange={(value) => formik.setFieldValue("categories", value)}
            placeholder="Select categories"
          />
          {formik.touched.categories && formik.errors.categories && (
            <p className="mt-1 text-sm text-red-600">
              {formik.errors.categories}
            </p>
          )}
        </div>
      </form>
    </Modal>
  );
};
