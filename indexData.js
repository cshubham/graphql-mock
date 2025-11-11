const { ApolloServer, gql } = require("apollo-server");

// 1. Define Schema
const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Post {
    id: ID!
    title: String!
    body: String!
    author: User!
  }

  type Query {
    users: [User!]!
    posts: [Post!]!
    user(id: ID!): User
  }
`;

// 2. Custom Mock Data
const users = [
  { id: "1", name: "Shubham", email: "shubham@example.com" },
  { id: "2", name: "Aditi", email: "aditi@example.com" }
];

const posts = [
  { id: "101", title: "GraphQL Basics", body: "Learn GraphQL step by step.", author: users[0] },
  { id: "102", title: "Apollo Federation", body: "Federation explained.", author: users[1] }
];

// 3. Resolvers with fixed responses
const resolvers = {
  Query: {
    users: () => users,
    posts: () => posts,
    user: (_, { id }) => users.find(u => u.id === id)
  },
  Post: {
    author: (post) => post.author
  }
};

// 4. Start Apollo Server
const server = new ApolloServer({ typeDefs, resolvers });



server.listen({ port: 5000 }).then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});

