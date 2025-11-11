import { gql } from 'apollo-server';

export const typeDefs = gql`
  # ============================================
  # 📚 GRAPHQL LEARNING SCHEMA
  # From Basics to Advanced
  # Test all queries and mutations in Apollo Sandbox!
  # ============================================

  # ============================================
  # 1️⃣ BASIC TYPES & SCALARS
  # ============================================
  
  "User type - demonstrates basic object types and nullability"
  type User {
    id: ID!                    # ! means NON-NULLABLE (always returns a value)
    name: String!              # String! = required string
    email: String!             # Will never be null
    age: Int                   # No ! = NULLABLE (can be null)
    bio: String                # Optional field
    isActive: Boolean!         # Boolean scalar
    posts: [Post!]!            # Relationship to posts (list is non-null, items non-null)
    friends: [User!]           # Nullable list of non-nullable users
    createdAt: String!         # In real apps, use DateTime custom scalar
  }

  # ============================================
  # 2️⃣ ENUMS (Fixed set of values)
  # ============================================
  
  "Enum type for post status - only these values allowed"
  enum PostStatus {
    DRAFT                      # Not published yet
    PUBLISHED                  # Live and visible
    ARCHIVED                   # Hidden from main feed
  }

  "Enum for user role"
  enum UserRole {
    ADMIN
    MODERATOR
    USER
    GUEST
  }

  # ============================================
  # 3️⃣ COMPLEX TYPES & RELATIONSHIPS
  # ============================================
  
  "Post type - demonstrates relationships between types, enums, and lists"
  type Post {
    id: ID!
    title: String!
    content: String!
    status: PostStatus!        # Using enum
    author: User!              # Relationship: Post belongs to User
    tags: [String!]!           # List of strings (never null, items never null)
    likes: Int!
    comments: [Comment!]!      # One-to-many relationship
    publishedAt: String        # Nullable - null if DRAFT
  }

  "Comment type - demonstrates nested relationships"
  type Comment {
    id: ID!
    text: String!
    author: User!              # Who wrote the comment
    post: Post!                # Which post it's on
    likes: Int!
    createdAt: String!
  }

  # ============================================
  # 4️⃣ INPUT TYPES (for mutations)
  # ============================================
  
  "Input types are used for complex arguments in mutations"
  input CreateUserInput {
    name: String!
    email: String!
    age: Int
    bio: String
  }

  input UpdateUserInput {
    name: String               # All optional - only update what's provided
    email: String
    age: Int
    bio: String
    isActive: Boolean
  }

  input CreatePostInput {
    title: String!
    content: String!
    status: PostStatus = DRAFT  # Default value
    authorId: ID!
    tags: [String!]
  }

  input PostFilterInput {
    status: PostStatus
    authorId: ID
    searchText: String
    minLikes: Int
  }

  # ============================================
  # 5️⃣ QUERIES (Read Operations)
  # ============================================
  
  type Query {
    # ---------- BASIC QUERIES ----------
    
    "Get all users - returns empty list if none found"
    users: [User!]!            # Non-null list of non-null users

    "Get all users - returns empty list if none found"
    users2: [User]            # Non-null list of non-null users

    
    "Get single user by ID - returns null if not found"
    user(id: ID!): User
    
    "Get user by email - demonstrates different argument types"
    userByEmail(email: String!): User
    
    # ---------- LIST HANDLING ----------
    
    "Get all posts with optional filtering"
    posts(
      filter: PostFilterInput  # Optional complex input
      limit: Int = 10          # Default value
      offset: Int = 0          # Pagination
    ): [Post!]!
    
    "Get posts by specific author"
    postsByAuthor(authorId: ID!): [Post!]!
    
    "Get single post by ID"
    post(id: ID!): Post
    
    # ---------- FILTERING & SEARCH ----------
    
    "Search users by name (case insensitive)"
    searchUsers(query: String!): [User!]!
    
    "Get active users only"
    activeUsers: [User!]!
    
    # ---------- AGGREGATION & STATS ----------
    
    "Get total count of users"
    userCount: Int!
    
    "Get total count of posts"
    postCount: Int!
    
    "Get statistics"
    stats: Stats!
  }

  # ============================================
  # 6️⃣ MUTATIONS (Write Operations)
  # ============================================
  
  type Mutation {
    # ---------- USER MUTATIONS ----------
    
    "Create a new user"
    createUser(input: CreateUserInput!): User!
    
    "Update existing user"
    updateUser(id: ID!, input: UpdateUserInput!): User!
    
    "Delete user by ID - returns true if successful"
    deleteUser(id: ID!): Boolean!
    
    "Toggle user active status"
    toggleUserActive(id: ID!): User!
    
    # ---------- POST MUTATIONS ----------
    
    "Create a new post"
    createPost(input: CreatePostInput!): Post!
    
    "Publish a draft post"
    publishPost(id: ID!): Post!
    
    "Like a post - returns updated post"
    likePost(id: ID!): Post!
    
    "Add comment to a post"
    addComment(postId: ID!, text: String!, authorId: ID!): Comment!
    
    # ---------- RELATIONSHIP MUTATIONS ----------
    
    "Add a friend connection between users"
    addFriend(userId: ID!, friendId: ID!): User!
  }

  # ============================================
  # 7️⃣ CUSTOM TYPES
  # ============================================
  
  "Stats type for aggregated data"
  type Stats {
    totalUsers: Int!
    totalPosts: Int!
    totalComments: Int!
    activeUsers: Int!
    publishedPosts: Int!
  }
`;

// ============================================
// 📊 MOCK DATABASE
// ============================================

let usersData = [
  { 
    id: "1", 
    name: "Alice", 
    email: "alice@example.com",
    age: 28,
    bio: "GraphQL enthusiast and developer",
    isActive: true,
    friendIds: ["2"],
    createdAt: "2024-01-15T10:00:00Z"
  },
  { 
    id: "2", 
    name: "Bob", 
    email: "bob@example.com",
    age: 32,
    bio: "Full-stack developer",
    isActive: true,
    friendIds: ["1", "3"],
    createdAt: "2024-02-20T14:30:00Z"
  },
  { 
    id: "3", 
    name: "Charlie", 
    email: "charlie@example.com",
    bio: null,
    isActive: false,
    friendIds: [],
    createdAt: "2024-03-10T09:15:00Z"
  },
  { 
    id: "4", 
    name: "Desi", 
    email: "Desi@example.com",
    bio: null,
    isActive: false,
    friendIds: [],
    createdAt: "2024-03-10T09:16:00Z"
  },
];

let usersData2 = [
  { 

  },
];

let postsData = [
  {
    id: "101",
    title: "Introduction to GraphQL",
    content: "GraphQL is a query language for APIs...",
    status: "PUBLISHED",
    authorId: "1",
    tags: ["graphql", "tutorial", "basics"],
    likes: 42,
    publishedAt: "2024-04-01T12:00:00Z"
  },
  {
    id: "102",
    title: "Advanced GraphQL Patterns",
    content: "Learn about fragments, directives, and more...",
    status: "PUBLISHED",
    authorId: "1",
    tags: ["graphql", "advanced"],
    likes: 28,
    publishedAt: "2024-04-15T15:30:00Z"
  },
  {
    id: "103",
    title: "My Draft Post",
    content: "This is still being written...",
    status: "DRAFT",
    authorId: "2",
    tags: ["draft"],
    likes: 0,
    publishedAt: null
  },
];

let commentsData = [
  {
    id: "1001",
    text: "Great explanation!",
    authorId: "2",
    postId: "101",
    likes: 5,
    createdAt: "2024-04-02T10:30:00Z"
  },
  {
    id: "1002",
    text: "Very helpful, thanks!",
    authorId: "3",
    postId: "101",
    likes: 3,
    createdAt: "2024-04-02T14:20:00Z"
  },
];

// ============================================
// 🔧 RESOLVERS
// ============================================

export const resolvers = {
  // ============================================
  // QUERY RESOLVERS
  // ============================================
  Query: {
    // Basic queries
    users: () => usersData,
    users2: () => usersData2,
    user: (_, { id }) => usersData.find(user => user.id === id),
    userByEmail: (_, { email }) => usersData.find(user => user.email === email),
    
    // Post queries with filtering
    posts: (_, { filter, limit = 10, offset = 0 }) => {
      let filtered = postsData;
      
      if (filter) {
        if (filter.status) {
          filtered = filtered.filter(post => post.status === filter.status);
        }
        if (filter.authorId) {
          filtered = filtered.filter(post => post.authorId === filter.authorId);
        }
        if (filter.searchText) {
          const search = filter.searchText.toLowerCase();
          filtered = filtered.filter(post => 
            post.title.toLowerCase().includes(search) || 
            post.content.toLowerCase().includes(search)
          );
        }
        if (filter.minLikes !== undefined) {
          filtered = filtered.filter(post => post.likes >= filter.minLikes);
        }
      }
      
      return filtered.slice(offset, offset + limit);
    },
    
    postsByAuthor: (_, { authorId }) => 
      postsData.filter(post => post.authorId === authorId),
    
    post: (_, { id }) => postsData.find(post => post.id === id),
    
    // Search and filter
    searchUsers: (_, { query }) => 
      usersData.filter(user => 
        user.name.toLowerCase().includes(query.toLowerCase())
      ),
    
    activeUsers: () => usersData.filter(user => user.isActive),
    
    // Aggregations
    userCount: () => usersData.length,
    postCount: () => postsData.length,
    
    stats: () => ({
      totalUsers: usersData.length,
      totalPosts: postsData.length,
      totalComments: commentsData.length,
      activeUsers: usersData.filter(u => u.isActive).length,
      publishedPosts: postsData.filter(p => p.status === 'PUBLISHED').length,
    }),
  },

  // ============================================
  // MUTATION RESOLVERS
  // ============================================
  Mutation: {
    // User mutations
    createUser: (_, { input }) => {
      const newUser = {
        id: String(usersData.length + 1),
        ...input,
        isActive: true,
        friendIds: [],
        createdAt: new Date().toISOString(),
      };
      usersData.push(newUser);
      return newUser;
    },
    
    updateUser: (_, { id, input }) => {
      const userIndex = usersData.findIndex(u => u.id === id);
      if (userIndex === -1) throw new Error(`User with ID ${id} not found`);
      
      usersData[userIndex] = { ...usersData[userIndex], ...input };
      return usersData[userIndex];
    },
    
    deleteUser: (_, { id }) => {
      const initialLength = usersData.length;
      usersData = usersData.filter(u => u.id !== id);
      return usersData.length < initialLength;
    },
    
    toggleUserActive: (_, { id }) => {
      const user = usersData.find(u => u.id === id);
      if (!user) throw new Error(`User with ID ${id} not found`);
      user.isActive = !user.isActive;
      return user;
    },
    
    // Post mutations
    createPost: (_, { input }) => {
      const newPost = {
        id: String(100 + postsData.length + 1),
        ...input,
        tags: input.tags || [],
        likes: 0,
        publishedAt: input.status === 'PUBLISHED' ? new Date().toISOString() : null,
      };
      postsData.push(newPost);
      return newPost;
    },
    
    publishPost: (_, { id }) => {
      const post = postsData.find(p => p.id === id);
      if (!post) throw new Error(`Post with ID ${id} not found`);
      post.status = 'PUBLISHED';
      post.publishedAt = new Date().toISOString();
      return post;
    },
    
    likePost: (_, { id }) => {
      const post = postsData.find(p => p.id === id);
      if (!post) throw new Error(`Post with ID ${id} not found`);
      post.likes += 1;
      return post;
    },
    
    addComment: (_, { postId, text, authorId }) => {
      const newComment = {
        id: String(1000 + commentsData.length + 1),
        text,
        authorId,
        postId,
        likes: 0,
        createdAt: new Date().toISOString(),
      };
      commentsData.push(newComment);
      return newComment;
    },
    
    addFriend: (_, { userId, friendId }) => {
      const user = usersData.find(u => u.id === userId);
      if (!user) throw new Error(`User with ID ${userId} not found`);
      if (!user.friendIds) user.friendIds = [];
      if (!user.friendIds.includes(friendId)) {
        user.friendIds.push(friendId);
      }
      return user;
    },
  },

  // ============================================
  // FIELD RESOLVERS (Relationships)
  // ============================================
  User: {
    posts: (user) => postsData.filter(post => post.authorId === user.id),
    friends: (user) => {
      if (!user.friendIds) return null;
      return user.friendIds.map(friendId => 
        usersData.find(u => u.id === friendId)
      ).filter(Boolean);
    },
  },

  Post: {
    author: (post) => usersData.find(user => user.id === post.authorId),
    comments: (post) => commentsData.filter(comment => comment.postId === post.id),
  },

  Comment: {
    author: (comment) => usersData.find(user => user.id === comment.authorId),
    post: (comment) => postsData.find(post => post.id === comment.postId),
  },
};

