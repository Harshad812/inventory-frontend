import { gql } from "@apollo/client";

export const CREATE_PRODUCT = gql`
  mutation CreateProduct(
    $productName: String!
    $quantity: Int!
    $description: String!
    $categoryIds: [ID!]!
  ) {
    createProduct(
      productName: $productName
      quantity: $quantity
      description: $description
      categoryIds: $categoryIds
    ) {
      success
      message
      product {
        id
        productName
        quantity
        description
        categories {
          id
          name
        }
      }
    }
  }
`;

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id) {
      success
      message
      product {
        id
        productName
        quantity
        description
        categories {
          id
          name
        }
      }
    }
  }
`;
