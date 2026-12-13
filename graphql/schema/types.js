import { gql } from "apollo-server";

export const typeDefs = gql`

    type User {
        id: ID!
        name: String!,
        username: String!,
        age: Int!,
        nationality: Nationality!
        friends: [User]
    }

    type Query {
        users: [User!]!
    }

    enum Nationality {
        CANADA
        BRAZIL
        CHILE
        INDIA
        GERMANY
    }
`