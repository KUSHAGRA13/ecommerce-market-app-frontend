import { gql } from '@apollo/client';

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      userId
    }
  }
`;

// UPDATED MUTATION
export const SIGNUP_MUTATION = gql`
  mutation Signup($email: String!, $password: String!, $phoneNumber: String!) {
    signup(email: $email, password: $password, phoneNumber: $phoneNumber) {
      token
      userId
    }
  }
`;