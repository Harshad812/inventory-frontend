import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query GetProducts(
    $page: Int
    $limit: Int
    $search: String
    $categoryIds: [ID]
  ) {
    getProducts(
      page: $page
      limit: $limit
      search: $search
      categoryIds: $categoryIds
    ) {
      products {
        id
        productName
        quantity
        description
        categories {
          id
          name
        }
      }
      totalProducts
      totalPages
      currentPage
    }
  }
`;

export const GET_CATEGORIES = gql`
  query {
    getCategories {
      success
      message
      categories {
        id
        name
      }
    }
  }
`;
