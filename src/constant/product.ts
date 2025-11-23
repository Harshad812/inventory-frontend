import * as Yup from "yup";

const ProductValidationSchema = Yup.object({
  productName: Yup.string()
    .min(3, "Product name must be at least 3 characters")
    .required("Product name is required"),
  quantity: Yup.number()
    .min(1, "Quantity must be at least 1")
    .required("Quantity is required"),
  description: Yup.string()
    .min(3, "Description must be at least 3 characters")
    .required("Description is required"),
  categories: Yup.array()
    .of(Yup.string())
    .min(1, "At least one category is required")
    .required("Categories are required"),
});

const ProductInitialValues = {
  productName: "",
  quantity: 0,
  description: "",
  categories: [],
};

const productConstants = {
  ProductValidationSchema,
  ProductInitialValues,
};

export default productConstants;
