import { ApolloServer } from 'apollo-server';
import { ApolloServerPluginLandingPageLocalDefault } from 'apollo-server-core';
import { typeDefs, resolvers } from './schema.js';

const server = new ApolloServer({ 
  typeDefs, 
  resolvers,
  introspection: true,
  csrfPrevention: false,  // Disable to allow Sandbox connections
  cache: 'bounded',
  cors: {
    origin: '*',  // Allow all origins for development
    credentials: true,
  },
  plugins: [
    ApolloServerPluginLandingPageLocalDefault({ 
      embed: true,
      includeCookies: true 
    })
  ],
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
  console.log(`📊 Open your browser and visit: ${url}`);
  console.log(`   Apollo Sandbox will load automatically with your schema!`);
  console.log(`\n   Or use hosted Sandbox: https://studio.apollographql.com/sandbox/explorer`);
});
