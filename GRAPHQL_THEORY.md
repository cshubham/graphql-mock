# 📖 GraphQL Theory & Concepts - Complete Reference

> **Your comprehensive guide to understanding GraphQL from first principles**

---

## 📑 Table of Contents

### Foundation
1. [What is GraphQL?](#what-is-graphql)
2. [GraphQL vs REST](#graphql-vs-rest)
3. [Core Philosophy](#core-philosophy)

### Type System
4. [Scalar Types](#scalar-types)
5. [Object Types](#object-types)
6. [Input Types](#input-types)
7. [Enum Types](#enum-types)
8. [Interface Types](#interface-types)
9. [Union Types](#union-types)
10. [List Types](#list-types)

### Schema Elements
11. [Fields](#fields)
12. [Arguments](#arguments)
13. [Nullability](#nullability)
14. [Default Values](#default-values)

### Operations
15. [Queries](#queries)
16. [Mutations](#mutations)
17. [Subscriptions](#subscriptions)

### Advanced Concepts
18. [Fragments](#fragments)
19. [Directives](#directives)
20. [Variables](#variables)
21. [Aliases](#aliases)
22. [Introspection](#introspection)

### Design Patterns
23. [Schema Design Best Practices](#schema-design-best-practices)
24. [Error Handling Patterns](#error-handling-patterns)
25. [Pagination Patterns](#pagination-patterns)
26. [Authentication & Authorization](#authentication--authorization)

---

## 1. What is GraphQL?

### Definition
**GraphQL** is a **query language for APIs** and a **runtime for executing those queries**. It was developed by Facebook in 2012 and open-sourced in 2015.

### Key Characteristics

1. **Strongly Typed**: Every piece of data has a specific type
2. **Hierarchical**: Queries mirror the shape of the data they return
3. **Client-Specified**: Clients request exactly what they need
4. **Introspective**: The API is self-documenting
5. **Single Endpoint**: Unlike REST, GraphQL uses one URL

### The GraphQL Flow

```
Client Query → GraphQL Server → Resolvers → Data Sources → Response
```

---

## 2. GraphQL vs REST

| Feature | GraphQL | REST |
|---------|---------|------|
| **Endpoints** | Single endpoint | Multiple endpoints |
| **Data Fetching** | Get exactly what you ask for | Fixed data structure |
| **Over-fetching** | No over-fetching | Common problem |
| **Under-fetching** | No under-fetching | Requires multiple requests |
| **Versioning** | No versioning needed | Requires API versioning |
| **Type System** | Strongly typed | Not typed by default |
| **Documentation** | Self-documenting via introspection | Requires external docs |

### When to Use GraphQL

✅ **Use GraphQL when:**
- You have complex, nested data relationships
- Different clients need different data shapes
- You want to avoid multiple round trips
- You need strong typing and validation
- Mobile apps need optimized data fetching
- You want self-documenting APIs

❌ **Consider REST when:**
- Simple CRUD operations are sufficient
- File uploads/downloads are primary use case
- Caching via HTTP is critical
- Team is not familiar with GraphQL
- Simple requirements don't justify learning curve

---

## 3. Core Philosophy

### The GraphQL Principles

1. **Ask for what you need, get exactly that**
   ```graphql
   # You ask for name and email
   { user(id: "1") { name email } }
   
   # You get only name and email
   { "user": { "name": "Alice", "email": "alice@example.com" } }
   ```

2. **Get many resources in a single request**
   ```graphql
   { 
     user(id: "1") { name posts { title } }
   }
   ```

3. **Describe what's possible with a type system**
   - Every field has a type
   - Types are validated at compile time

4. **Powerful developer tools**
   - Introspection enables great tooling
   - Auto-completion, validation, documentation

---

## 4. Scalar Types

### What are Scalars?

**Scalars** are primitive data types that resolve to a single value. They are the "leaves" of your query tree.

### Built-in Scalars

#### **ID**
```graphql
type User {
  id: ID!  # Unique identifier
}
```
- Serialized as a String
- Meant to be unique
- Not intended to be human-readable
- Used for cache keys

**When to use:** Primary keys, unique identifiers

#### **String**
```graphql
type User {
  name: String!
  bio: String
}
```
- UTF-8 character sequence
- Can be any text

**When to use:** Text data, names, descriptions, emails

#### **Int**
```graphql
type User {
  age: Int
  followerCount: Int!
}
```
- 32-bit signed integer
- Range: -2,147,483,648 to 2,147,483,647

**When to use:** Counts, ages, years, small numbers

#### **Float**
```graphql
type Product {
  price: Float!
  rating: Float
}
```
- Double-precision floating-point
- Decimal numbers

**When to use:** Prices, ratings, percentages, measurements

#### **Boolean**
```graphql
type User {
  isActive: Boolean!
  emailVerified: Boolean
}
```
- true or false

**When to use:** Flags, toggles, binary states

### Custom Scalars

You can define custom scalars for specialized types:

```graphql
scalar DateTime
scalar Email
scalar URL
scalar JSON

type User {
  createdAt: DateTime!
  email: Email!
  website: URL
  metadata: JSON
}
```

**When to use custom scalars:**
- Date/time handling (DateTime)
- Email validation (Email)
- URL validation (URL)
- Arbitrary data (JSON)
- Binary data (Upload)

---

## 5. Object Types

### What are Object Types?

**Object types** are the building blocks of a GraphQL schema. They represent entities in your application.

### Basic Object Type

```graphql
type User {
  id: ID!
  name: String!
  email: String!
  age: Int
}
```

**Anatomy:**
- `type` keyword
- Type name (PascalCase by convention)
- Fields with types
- Optional nullability markers (`!`)

### Object Types with Relationships

```graphql
type User {
  id: ID!
  name: String!
  posts: [Post!]!  # One-to-many relationship
  profile: Profile  # One-to-one relationship
}

type Post {
  id: ID!
  title: String!
  author: User!     # Belongs to relationship
}

type Profile {
  bio: String
  user: User!
}
```

### When to Use Object Types

✅ **Use object types for:**
- Entities in your domain (User, Post, Product)
- Response types from queries/mutations
- Modeling complex data structures
- Representing relationships between entities

**Best Practices:**
- One object type per domain entity
- Keep types focused and cohesive
- Use clear, descriptive names
- Model real-world concepts

---

## 6. Input Types

### What are Input Types?

**Input types** are used for complex arguments in queries and mutations. They're like object types but for input.

### Syntax

```graphql
input CreateUserInput {
  name: String!
  email: String!
  age: Int
  bio: String
}

input UpdateUserInput {
  name: String      # All fields optional for updates
  email: String
  age: Int
}

input PostFilterInput {
  status: PostStatus
  authorId: ID
  searchText: String
  minLikes: Int
}
```

### Usage in Mutations

```graphql
type Mutation {
  createUser(input: CreateUserInput!): User!
  updateUser(id: ID!, input: UpdateUserInput!): User!
}
```

### Object Type vs Input Type

| Feature | Object Type | Input Type |
|---------|-------------|------------|
| **Purpose** | Output/Response | Input/Arguments |
| **Keyword** | `type` | `input` |
| **Can have** | Any field type | Only scalars, enums, other inputs |
| **Can't have** | N/A | Object types as fields |
| **Can define** | Field resolvers | No resolvers |

### When to Use Input Types

✅ **Use input types when:**
- Mutation has multiple related arguments
- Same group of arguments used in multiple places
- You want validation on complex input
- Creating or updating entities

❌ **Don't use input types when:**
- Single simple argument (use scalar directly)
- Query with 1-2 arguments (use individual args)

**Example Comparison:**

```graphql
# ❌ Without Input Type (verbose for complex args)
type Mutation {
  createUser(
    name: String!,
    email: String!,
    age: Int,
    bio: String,
    address: String,
    phone: String
  ): User!
}

# ✅ With Input Type (clean and reusable)
type Mutation {
  createUser(input: CreateUserInput!): User!
}
```

---

## 7. Enum Types

### What are Enums?

**Enums** (enumerations) define a type with a fixed set of possible values. They provide type safety and prevent invalid values.

### Syntax

```graphql
enum PostStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
  DELETED
}

enum UserRole {
  ADMIN
  MODERATOR
  USER
  GUEST
}

enum SortOrder {
  ASC
  DESC
}
```

### Usage

```graphql
type Post {
  status: PostStatus!  # Must be one of the enum values
}

type Query {
  posts(
    status: PostStatus,      # Optional filter
    sortOrder: SortOrder     # Optional sort
  ): [Post!]!
}
```

### Benefits of Enums

1. **Type Safety**: Only valid values allowed
2. **Self-Documenting**: Clear what values are possible
3. **Autocomplete**: IDEs can suggest valid values
4. **Validation**: GraphQL validates at query time
5. **Refactoring**: Easy to find all usages

### When to Use Enums

✅ **Use enums for:**
- Status fields (ACTIVE, INACTIVE, PENDING)
- Roles (ADMIN, USER, GUEST)
- Categories with fixed options
- Sort orders (ASC, DESC)
- Any field with 2-10 predefined values

❌ **Don't use enums for:**
- Open-ended values (use String)
- Frequently changing values
- Large sets of values (100+ items)
- User-generated values

**Example:**

```graphql
# ✅ Good use of enum
enum OrderStatus {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}

# ❌ Bad use of enum (too many, changes often)
enum Country {
  AFGHANISTAN
  ALBANIA
  # ... 200+ more countries
}
# Better: Use String with validation in resolver
```

---

## 8. Interface Types

### What are Interfaces?

**Interfaces** are abstract types that define a set of fields. Types can implement interfaces, inheriting those fields.

### Syntax

```graphql
interface Node {
  id: ID!
  createdAt: String!
}

interface Timestamped {
  createdAt: String!
  updatedAt: String!
}

type User implements Node & Timestamped {
  id: ID!              # From Node
  createdAt: String!   # From both
  updatedAt: String!   # From Timestamped
  name: String!        # User-specific field
  email: String!
}

type Post implements Node & Timestamped {
  id: ID!
  createdAt: String!
  updatedAt: String!
  title: String!
  content: String!
}
```

### Querying Interfaces

```graphql
# Query for interface type
query {
  search(query: "test"): [Node!]! {
    id
    createdAt
    
    # Use inline fragments for type-specific fields
    ... on User {
      name
      email
    }
    
    ... on Post {
      title
      content
    }
  }
}
```

### When to Use Interfaces

✅ **Use interfaces when:**
- Multiple types share common fields
- You want to return different types from one field
- Modeling polymorphic relationships
- Creating a unified search or feed

**Common Use Cases:**
- **Node pattern**: All entities have `id`
- **Timestamped pattern**: All entities have created/updated dates
- **Search results**: Different types in one list
- **Feeds**: Mixed content types (Posts, Photos, Videos)

❌ **Don't use interfaces when:**
- Types have no shared fields
- You need a simpler Union type
- Adding unnecessary complexity

**Example:**

```graphql
interface SearchResult {
  id: ID!
  title: String!
  relevance: Float!
}

type Article implements SearchResult {
  id: ID!
  title: String!
  relevance: Float!
  author: User!
  body: String!
}

type Video implements SearchResult {
  id: ID!
  title: String!
  relevance: Float!
  duration: Int!
  url: String!
}

type Query {
  search(query: String!): [SearchResult!]!
}
```

---

## 9. Union Types

### What are Unions?

**Unions** represent a value that could be one of several types. Unlike interfaces, union types don't share fields.

### Syntax

```graphql
union SearchResult = User | Post | Comment

union Media = Image | Video | Audio

union PaymentMethod = CreditCard | PayPal | BankTransfer
```

### Usage

```graphql
type Query {
  search(query: String!): [SearchResult!]!
}

# Querying unions requires inline fragments
query {
  search(query: "graphql") {
    ... on User {
      name
      email
    }
    
    ... on Post {
      title
      content
    }
    
    ... on Comment {
      text
      author { name }
    }
  }
}
```

### Using __typename

```graphql
query {
  search(query: "test") {
    __typename  # Returns the actual type name
    
    ... on User {
      name
    }
    ... on Post {
      title
    }
  }
}

# Response:
{
  "search": [
    { "__typename": "User", "name": "Alice" },
    { "__typename": "Post", "title": "GraphQL Guide" }
  ]
}
```

### Interface vs Union

| Feature | Interface | Union |
|---------|-----------|-------|
| **Shared fields** | Yes, must be queried | No shared fields |
| **Query without fragments** | Can query shared fields | Must use fragments |
| **Use case** | Types with commonality | Completely different types |
| **Implementation** | `implements` keyword | Listed in union |

### When to Use Unions

✅ **Use unions when:**
- Returning one of several unrelated types
- Types don't share common fields
- Modeling "either/or" scenarios
- Feed with mixed content types

**Common Use Cases:**
- Search results (different entity types)
- Activity feeds (different event types)
- Error handling (Result | Error)
- Notifications (different notification types)

**Example:**

```graphql
# Mixed feed
union FeedItem = Post | Photo | Video | Poll

type Query {
  feed: [FeedItem!]!
}

# Activity log
union Activity = 
  | UserCreatedActivity
  | PostPublishedActivity
  | CommentAddedActivity
  | LikeActivity

type Query {
  activityLog: [Activity!]!
}

# Result pattern for errors
union CreateUserResult = User | ValidationError | DatabaseError

type Mutation {
  createUser(input: CreateUserInput!): CreateUserResult!
}
```

---

## 10. List Types

### What are Lists?

**Lists** represent arrays of values. They can have different nullability configurations.

### The Four Patterns

```graphql
type User {
  # Pattern 1: Nullable list, nullable items
  friends: [User]
  # null, or [User, null, User]
  
  # Pattern 2: Non-null list, nullable items
  posts: [Post]!
  # Always array, but [Post, null, Post] allowed
  
  # Pattern 3: Nullable list, non-null items
  tags: [String!]
  # null, or [String, String] (no nulls in array)
  
  # Pattern 4: Non-null list, non-null items
  emails: [String!]!
  # Always array, [String, String] (guaranteed)
}
```

### Understanding Each Pattern

#### Pattern 1: `[Type]`
```graphql
friends: [User]
```
- ✅ Can return `null`
- ✅ Can return `[]`
- ✅ Can return `[User, null, User]`

**When to use:** Optional relationships where both the list and items can be missing.

#### Pattern 2: `[Type]!`
```graphql
posts: [Post]!
```
- ❌ Cannot return `null`
- ✅ Can return `[]`
- ✅ Can return `[Post, null, Post]`

**When to use:** The list always exists, but items might be partial/null.

#### Pattern 3: `[Type!]`
```graphql
tags: [String!]
```
- ✅ Can return `null`
- ✅ Can return `[]`
- ❌ Cannot return `[String, null, String]`

**When to use:** Optional list, but if it exists, all items are valid.

#### Pattern 4: `[Type!]!` ⭐ Most Common
```graphql
emails: [String!]!
```
- ❌ Cannot return `null`
- ✅ Can return `[]`
- ❌ Cannot return `[String, null, String]`

**When to use:** List always exists, and all items are always valid. **This is the most common pattern.**

### Best Practices

```graphql
type User {
  # ✅ Good: Clear expectations
  posts: [Post!]!        # Always a list, all items valid
  tags: [String!]!       # Always a list, all strings valid
  
  # ⚠️ Use carefully: Nullable items
  friends: [User]!       # List exists, but friends can be null?
  
  # ❌ Avoid: Unclear semantics
  emails: [String]       # List can be null, items can be null
}
```

**Recommendation:** Use `[Type!]!` by default unless you have a specific reason for nullability.

---

## 11. Fields

### What are Fields?

**Fields** are the properties of an object type. They define what data can be queried.

### Basic Fields

```graphql
type User {
  id: ID!           # Simple scalar field
  name: String!     # Another scalar
  age: Int          # Nullable scalar
}
```

### Fields with Relationships

```graphql
type User {
  id: ID!
  name: String!
  posts: [Post!]!      # One-to-many relationship
  profile: Profile     # One-to-one relationship
  friends: [User!]!    # Self-referential relationship
}
```

### Fields with Arguments

```graphql
type User {
  posts(
    limit: Int = 10,
    offset: Int = 0,
    status: PostStatus
  ): [Post!]!
}
```

### Computed Fields

Fields don't have to map directly to database columns:

```graphql
type User {
  firstName: String!
  lastName: String!
  
  # Computed field
  fullName: String!     # Resolved by combining firstName + lastName
  age: Int              # Computed from birthDate
  postCount: Int!       # Counted from posts relationship
}
```

### Field Naming Conventions

```graphql
# ✅ Good: Clear, descriptive names
type User {
  id: ID!
  email: String!
  isActive: Boolean!
  createdAt: String!
  posts: [Post!]!
}

# ❌ Bad: Unclear, abbreviated
type User {
  id: ID!
  em: String!
  act: Boolean!
  dt: String!
  p: [Post!]!
}
```

**Conventions:**
- Use camelCase
- Boolean fields start with `is`, `has`, `can`
- Lists are plural (`posts`, not `postList`)
- Dates end with `At` or `Date`

---

## 12. Arguments

### What are Arguments?

**Arguments** allow you to pass values to fields to customize their behavior.

### Basic Arguments

```graphql
type Query {
  user(id: ID!): User
  post(id: ID!): Post
  userByEmail(email: String!): User
}
```

### Multiple Arguments

```graphql
type Query {
  posts(
    limit: Int,
    offset: Int,
    status: PostStatus,
    authorId: ID
  ): [Post!]!
}
```

### Arguments with Default Values

```graphql
type Query {
  posts(
    limit: Int = 10,        # Default: 10
    offset: Int = 0,        # Default: 0
    sortOrder: SortOrder = DESC  # Default: DESC
  ): [Post!]!
}
```

### Input Type Arguments

```graphql
type Mutation {
  createUser(input: CreateUserInput!): User!
  updatePost(id: ID!, input: UpdatePostInput!): Post!
}
```

### Field-Level Arguments

```graphql
type User {
  # Arguments on fields
  posts(
    limit: Int = 10,
    status: PostStatus
  ): [Post!]!
  
  friends(
    limit: Int = 20
  ): [User!]!
}
```

### When to Use Arguments

✅ **Use arguments for:**
- Filtering data (`status: PUBLISHED`)
- Pagination (`limit`, `offset`)
- Sorting (`sortOrder: ASC`)
- Searching (`query: "graphql"`)
- Customizing field behavior

**Best Practices:**
- Required arguments use `!`
- Optional arguments don't use `!`
- Provide sensible defaults
- Group related arguments in input types
- Keep argument lists short (< 5 individual args)

---

## 13. Nullability

### What is Nullability?

**Nullability** determines whether a field can return `null`. It's one of GraphQL's most important features for guarantees.

### The Exclamation Mark (`!`)

```graphql
type User {
  name: String!    # NON-NULLABLE: Always has a value
  age: Int         # NULLABLE: Can be null
}
```

### Nullability Rules

```graphql
type User {
  # Non-nullable scalar
  id: ID!              # ✅ "123"
  # ❌ null - ERROR!
  
  # Nullable scalar
  age: Int             # ✅ 25
  # ✅ null - OK
  
  # Non-null list, non-null items
  emails: [String!]!   # ✅ []
  # ✅ ["a@example.com"]
  # ❌ null - ERROR!
  # ❌ ["a@example.com", null] - ERROR!
  
  # Nullable list, non-null items
  tags: [String!]      # ✅ null
  # ✅ []
  # ✅ ["graphql"]
  # ❌ ["graphql", null] - ERROR!
}
```

### Error Propagation

When a non-null field resolves to null, the error propagates:

```graphql
type User {
  name: String!
  email: String!
}

type Query {
  user(id: ID!): User    # User is nullable
}
```

**Scenario 1:** User found, all fields present
```json
{ "data": { "user": { "name": "Alice", "email": "alice@example.com" } } }
```

**Scenario 2:** User not found
```json
{ "data": { "user": null } }
```

**Scenario 3:** User found, but email is null (ERROR!)
```json
{
  "data": { "user": null },
  "errors": [{
    "message": "Cannot return null for non-nullable field User.email"
  }]
}
```

### Nullability Best Practices

```graphql
# ✅ Good: Required data is non-null
type User {
  id: ID!
  name: String!
  email: String!
  age: Int              # Truly optional
  bio: String           # Truly optional
}

# ✅ Good: Lists are usually non-null
type User {
  posts: [Post!]!       # Empty array if no posts
  friends: [User!]!     # Empty array if no friends
}

# ⚠️ Be careful: Don't over-use non-null
type User {
  profileImageUrl: String!  # What if user has no image?
  # Better: profileImageUrl: String
}

# ❌ Avoid: Everything nullable
type User {
  id: ID         # ID should never be null!
  name: String   # Name should probably be required
}
```

**Golden Rules:**
1. **Make fields non-null by default** if they're always present
2. **Use nullable for truly optional data**
3. **Lists should usually be non-null** (return `[]` instead of `null`)
4. **ID fields are almost always non-null**
5. **Think about the client** - what guarantees do they need?

---

## 14. Default Values

### What are Default Values?

**Default values** specify what value an argument should have if not provided.

### Syntax

```graphql
type Query {
  posts(
    limit: Int = 10,              # Default: 10
    offset: Int = 0,              # Default: 0
    status: PostStatus = PUBLISHED,  # Default: PUBLISHED
    includeArchived: Boolean = false # Default: false
  ): [Post!]!
}
```

### Usage

```graphql
# Query 1: Using defaults
query {
  posts {
    title
  }
}
# Equivalent to: posts(limit: 10, offset: 0, status: PUBLISHED)

# Query 2: Overriding some defaults
query {
  posts(limit: 5) {
    title
  }
}
# limit: 5, offset: 0, status: PUBLISHED (other defaults used)

# Query 3: Overriding all
query {
  posts(limit: 20, offset: 10, status: DRAFT) {
    title
  }
}
```

### Input Type Defaults

```graphql
input CreatePostInput {
  title: String!
  content: String!
  status: PostStatus = DRAFT    # New posts are drafts by default
  allowComments: Boolean = true  # Comments allowed by default
  tags: [String!] = []          # Empty array by default
}
```

### When to Use Defaults

✅ **Use default values for:**
- Common use cases (pagination: `limit: 10`)
- Boolean flags (`isPublic: false`)
- Safe defaults (`status: DRAFT`)
- List defaults (`tags: []`)

❌ **Don't use defaults for:**
- Security-sensitive values
- Required business logic inputs
- Values that should be explicit

**Best Practices:**
- Choose sensible, safe defaults
- Document why a default was chosen
- Consider most common use case
- Defaults should work for 80% of queries

---

## 15. Queries

### What are Queries?

**Queries** are read operations in GraphQL. They fetch data without causing side effects.

### Query Type

```graphql
type Query {
  # Get single item
  user(id: ID!): User
  post(id: ID!): Post
  
  # Get lists
  users: [User!]!
  posts: [Post!]!
  
  # With filtering
  postsByAuthor(authorId: ID!): [Post!]!
  
  # With pagination
  posts(limit: Int, offset: Int): [Post!]!
  
  # Search
  searchUsers(query: String!): [User!]!
  
  # Aggregations
  userCount: Int!
  stats: Stats!
}
```

### Query Operations

```graphql
# Named query (recommended)
query GetUser {
  user(id: "1") {
    name
    email
  }
}

# Anonymous query (for quick tests)
{
  user(id: "1") {
    name
  }
}

# Multiple queries
query GetUserAndPosts {
  user(id: "1") {
    name
  }
  posts {
    title
  }
}
```

### Naming Conventions

```graphql
type Query {
  # ✅ Good: Clear, descriptive
  user(id: ID!): User
  users: [User!]!
  userByEmail(email: String!): User
  activeUsers: [User!]!
  searchUsers(query: String!): [User!]!
  
  # ❌ Bad: Unclear
  get(id: ID!): User
  u: [User!]!
  fetch(e: String!): User
}
```

**Conventions:**
- Singular for single items: `user`, `post`
- Plural for lists: `users`, `posts`
- Descriptive filters: `activeUsers`, `publishedPosts`
- Search prefix: `searchUsers`, `searchPosts`
- Counts use `Count` suffix: `userCount`, `postCount`

---

## 16. Mutations

### What are Mutations?

**Mutations** are write operations in GraphQL. They modify data and can have side effects.

### Mutation Type

```graphql
type Mutation {
  # Create
  createUser(input: CreateUserInput!): User!
  createPost(input: CreatePostInput!): Post!
  
  # Update
  updateUser(id: ID!, input: UpdateUserInput!): User!
  updatePost(id: ID!, input: UpdatePostInput!): Post!
  
  # Delete
  deleteUser(id: ID!): Boolean!
  deletePost(id: ID!): Boolean!
  
  # Actions
  publishPost(id: ID!): Post!
  likePost(id: ID!): Post!
  followUser(userId: ID!): User!
}
```

### Mutation Operations

```graphql
mutation CreateUser {
  createUser(input: {
    name: "Alice"
    email: "alice@example.com"
  }) {
    id
    name
    email
    createdAt
  }
}
```

### Multiple Mutations

Mutations execute **sequentially** (one after another):

```graphql
mutation CreateUserAndPost {
  # Runs first
  user: createUser(input: {
    name: "Alice"
    email: "alice@example.com"
  }) {
    id
  }
  
  # Runs second (after user is created)
  post: createPost(input: {
    title: "First Post"
    authorId: "1"  # Use the ID from above
  }) {
    id
    title
  }
}
```

### Naming Conventions

```graphql
type Mutation {
  # ✅ Good: Verb + Noun
  createUser(input: CreateUserInput!): User!
  updateUser(id: ID!, input: UpdateUserInput!): User!
  deleteUser(id: ID!): Boolean!
  publishPost(id: ID!): Post!
  likePost(id: ID!): Post!
  
  # ❌ Bad: Unclear action
  user(input: CreateUserInput!): User!
  modify(id: ID!): User!
  post(id: ID!): Boolean!
}
```

**Conventions:**
- Start with verb: `create`, `update`, `delete`, `add`, `remove`
- Describe action clearly: `publishPost`, `likePost`
- Return modified object (not just Boolean)
- Use input types for complex mutations

### Mutation Response Patterns

```graphql
# Pattern 1: Return the modified object
type Mutation {
  updateUser(id: ID!, input: UpdateUserInput!): User!
}

# Pattern 2: Return Boolean for simple operations
type Mutation {
  deleteUser(id: ID!): Boolean!
}

# Pattern 3: Return custom response type
type CreateUserResponse {
  user: User!
  token: String!
}

type Mutation {
  createUser(input: CreateUserInput!): CreateUserResponse!
}

# Pattern 4: Return union for error handling
union CreateUserResult = User | ValidationError

type Mutation {
  createUser(input: CreateUserInput!): CreateUserResult!
}
```

---

## 17. Subscriptions

### What are Subscriptions?

**Subscriptions** enable real-time updates. The server pushes data to the client when events occur.

### Subscription Type

```graphql
type Subscription {
  # Subscribe to new posts
  postCreated: Post!
  
  # Subscribe to updates for a specific post
  postUpdated(id: ID!): Post!
  
  # Subscribe to comments on a post
  commentAdded(postId: ID!): Comment!
  
  # Subscribe to user online status
  userStatusChanged(userId: ID!): UserStatus!
}
```

### Subscription Operation

```graphql
subscription OnNewPost {
  postCreated {
    id
    title
    author {
      name
    }
  }
}

# Server pushes data when a post is created:
{
  "data": {
    "postCreated": {
      "id": "104",
      "title": "New Post",
      "author": { "name": "Alice" }
    }
  }
}
```

### When to Use Subscriptions

✅ **Use subscriptions for:**
- Real-time notifications
- Chat applications
- Live feeds/activity streams
- Collaborative editing
- Live dashboards
- Game state updates
- IoT sensor data

❌ **Don't use subscriptions for:**
- Regular data fetching (use queries)
- One-time updates (use mutations)
- Data you need immediately (use queries)

### Subscription vs Polling

```graphql
# ❌ Polling (inefficient)
query GetPosts {
  posts { id title }
}
# Client polls every 5 seconds

# ✅ Subscription (efficient)
subscription OnNewPost {
  postCreated { id title }
}
# Server pushes only when data changes
```

---

## 18. Fragments

### What are Fragments?

**Fragments** are reusable units of fields. They help avoid repeating the same field selections.

### Named Fragments

```graphql
fragment UserInfo on User {
  id
  name
  email
  createdAt
}

query GetUsers {
  alice: user(id: "1") {
    ...UserInfo
  }
  bob: user(id: "2") {
    ...UserInfo
  }
}
```

### Nested Fragments

```graphql
fragment UserBasic on User {
  id
  name
}

fragment PostInfo on Post {
  id
  title
  author {
    ...UserBasic
  }
}

query {
  posts {
    ...PostInfo
  }
}
```

### Inline Fragments

Used with unions and interfaces:

```graphql
query {
  search(query: "test") {
    ... on User {
      name
      email
    }
    ... on Post {
      title
      content
    }
    ... on Comment {
      text
    }
  }
}
```

### When to Use Fragments

✅ **Use fragments for:**
- Repeating the same field selections
- Consistent data fetching across components
- Querying interfaces/unions
- Complex nested structures

**Benefits:**
- DRY (Don't Repeat Yourself)
- Consistency across queries
- Easier refactoring
- Component co-location (in client apps)

---

## 19. Directives

### What are Directives?

**Directives** modify query execution. They change how fields are handled.

### Built-in Directives

#### `@include`

Include field conditionally:

```graphql
query GetUser($includeEmail: Boolean!) {
  user(id: "1") {
    name
    email @include(if: $includeEmail)
  }
}

# Variables:
{ "includeEmail": true }  # email is included
{ "includeEmail": false } # email is excluded
```

#### `@skip`

Skip field conditionally:

```graphql
query GetUser($skipBio: Boolean!) {
  user(id: "1") {
    name
    bio @skip(if: $skipBio)
  }
}

# Variables:
{ "skipBio": true }  # bio is excluded
{ "skipBio": false } # bio is included
```

#### `@deprecated`

Mark fields as deprecated (schema definition):

```graphql
type User {
  id: ID!
  name: String!
  fullName: String! @deprecated(reason: "Use 'name' instead")
  email: String!
  emailAddress: String! @deprecated(reason: "Use 'email' field")
}
```

### Custom Directives

You can define custom directives:

```graphql
directive @auth(requires: Role!) on FIELD_DEFINITION

enum Role {
  ADMIN
  USER
  GUEST
}

type Query {
  users: [User!]! @auth(requires: ADMIN)
  posts: [Post!]!
}
```

### Directive Locations

Directives can be applied to different locations:

```graphql
# On field definitions (in schema)
type User {
  email: String! @deprecated(reason: "Use contactEmail")
}

# On fields (in queries)
query {
  user(id: "1") {
    email @include(if: $showEmail)
  }
}

# On fragment spreads
query {
  ...UserInfo @include(if: $showUser)
}

# On inline fragments
query {
  search {
    ... on User @include(if: $showUsers) {
      name
    }
  }
}
```

---

## 20. Variables

### What are Variables?

**Variables** make queries reusable and prevent injection attacks.

### Syntax

```graphql
# Define variable with type
query GetUser($userId: ID!) {
  user(id: $userId) {
    name
    email
  }
}

# Variables (separate JSON object):
{
  "userId": "1"
}
```

### Variable Types

```graphql
query Example(
  $id: ID!,                    # Required
  $name: String,               # Optional
  $limit: Int = 10,           # With default
  $input: CreateUserInput!,   # Input type
  $status: PostStatus         # Enum
) {
  # ... use variables
}
```

### Variable Best Practices

```graphql
# ✅ Good: Using variables
query GetUser($userId: ID!) {
  user(id: $userId) {
    name
  }
}

# ❌ Bad: Hardcoded values (vulnerable to injection!)
query {
  user(id: "1") {
    name
  }
}
```

**Always use variables for:**
- User input
- Dynamic queries
- Reusable queries
- Security (prevents injection)

---

## 21. Aliases

### What are Aliases?

**Aliases** rename fields in the response or allow querying the same field multiple times.

### Basic Alias

```graphql
query {
  user(id: "1") {
    userId: id          # Rename id to userId
    fullName: name      # Rename name to fullName
    emailAddress: email # Rename email to emailAddress
  }
}

# Response:
{
  "user": {
    "userId": "1",
    "fullName": "Alice",
    "emailAddress": "alice@example.com"
  }
}
```

### Query Same Field Multiple Times

```graphql
query {
  alice: user(id: "1") {
    name
  }
  bob: user(id: "2") {
    name
  }
  charlie: user(id: "3") {
    name
  }
}

# Response:
{
  "alice": { "name": "Alice" },
  "bob": { "name": "Bob" },
  "charlie": { "name": "Charlie" }
}
```

### Complex Alias Example

```graphql
query {
  published: posts(filter: { status: PUBLISHED }) {
    title
  }
  drafts: posts(filter: { status: DRAFT }) {
    title
  }
  popular: posts(filter: { minLikes: 100 }) {
    title
    likes
  }
}
```

---

## 22. Introspection

### What is Introspection?

**Introspection** allows you to query the GraphQL schema itself. This makes GraphQL self-documenting.

### Schema Introspection

```graphql
# Get all types
{
  __schema {
    types {
      name
      kind
    }
  }
}

# Get query type
{
  __schema {
    queryType {
      name
      fields {
        name
        type {
          name
        }
      }
    }
  }
}
```

### Type Introspection

```graphql
# Get details of a specific type
{
  __type(name: "User") {
    name
    kind
    fields {
      name
      type {
        name
        kind
      }
    }
  }
}
```

### Introspection Powers Tools

Introspection enables:
- **GraphQL Playground** - Interactive IDE
- **Apollo Studio** - Schema explorer
- **GraphQL IDEs** - Auto-completion
- **Code generation** - Type generation for clients
- **Documentation** - Auto-generated docs

**Security Note:** Disable introspection in production!

---

## 23. Schema Design Best Practices

### Design Principles

#### 1. **Design for Clients, Not Databases**

```graphql
# ❌ Bad: Exposes database structure
type User {
  user_id: ID!
  first_name: String!
  last_name: String!
  created_at: String!
}

# ✅ Good: Client-friendly API
type User {
  id: ID!
  firstName: String!
  lastName: String!
  fullName: String!     # Computed field
  createdAt: String!
}
```

#### 2. **Use Descriptive Names**

```graphql
# ❌ Bad
type Query {
  u(i: ID!): U
  p: [P!]!
}

# ✅ Good
type Query {
  user(id: ID!): User
  posts: [Post!]!
}
```

#### 3. **Group Related Fields in Types**

```graphql
# ❌ Bad: Flat structure
type User {
  id: ID!
  street: String
  city: String
  country: String
  zipCode: String
}

# ✅ Good: Nested structure
type User {
  id: ID!
  address: Address!
}

type Address {
  street: String!
  city: String!
  country: String!
  zipCode: String!
}
```

#### 4. **Use Enums for Fixed Values**

```graphql
# ❌ Bad: String type (allows any value)
type Post {
  status: String!  # "published", "draft", "PUBLISHED"?, "Draft"?
}

# ✅ Good: Enum (type-safe)
enum PostStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

type Post {
  status: PostStatus!
}
```

#### 5. **Make Lists Non-Null**

```graphql
# ❌ Bad: Nullable list
type User {
  posts: [Post!]  # Can return null
}

# ✅ Good: Non-null list
type User {
  posts: [Post!]!  # Always returns array (can be empty)
}
```

#### 6. **Use Input Types for Mutations**

```graphql
# ❌ Bad: Many arguments
type Mutation {
  createUser(name: String!, email: String!, age: Int, bio: String): User!
}

# ✅ Good: Input type
type Mutation {
  createUser(input: CreateUserInput!): User!
}

input CreateUserInput {
  name: String!
  email: String!
  age: Int
  bio: String
}
```

#### 7. **Return Meaningful Data from Mutations**

```graphql
# ❌ Bad: Just Boolean
type Mutation {
  deleteUser(id: ID!): Boolean!
}

# ✅ Good: Return what was affected
type Mutation {
  deleteUser(id: ID!): DeleteUserPayload!
}

type DeleteUserPayload {
  success: Boolean!
  deletedUserId: ID!
  message: String
}
```

---

## 24. Error Handling Patterns

### Pattern 1: Nullable Fields

```graphql
type Query {
  user(id: ID!): User  # Returns null if not found
}

query {
  user(id: "999") {
    name
  }
}

# Response:
{ "data": { "user": null } }
```

### Pattern 2: Errors Array

```graphql
mutation {
  createUser(input: { email: "invalid" }) {
    id
  }
}

# Response:
{
  "errors": [{
    "message": "Invalid email format",
    "path": ["createUser"]
  }],
  "data": { "createUser": null }
}
```

### Pattern 3: Error in Response Type

```graphql
type CreateUserPayload {
  user: User
  errors: [UserError!]!
}

type UserError {
  field: String!
  message: String!
}

type Mutation {
  createUser(input: CreateUserInput!): CreateUserPayload!
}

# Response:
{
  "data": {
    "createUser": {
      "user": null,
      "errors": [
        { "field": "email", "message": "Email already taken" }
      ]
    }
  }
}
```

### Pattern 4: Union Types

```graphql
union CreateUserResult = User | ValidationError | DatabaseError

type ValidationError {
  field: String!
  message: String!
}

type DatabaseError {
  message: String!
  code: String!
}

type Mutation {
  createUser(input: CreateUserInput!): CreateUserResult!
}

# Response:
{
  "data": {
    "createUser": {
      "__typename": "ValidationError",
      "field": "email",
      "message": "Invalid email"
    }
  }
}
```

---

## 25. Pagination Patterns

### Pattern 1: Offset-Based (Limit/Offset)

```graphql
type Query {
  posts(limit: Int = 10, offset: Int = 0): [Post!]!
}

# Page 1
query { posts(limit: 10, offset: 0) { id title } }

# Page 2
query { posts(limit: 10, offset: 10) { id title } }
```

**Pros:** Simple, familiar  
**Cons:** Performance issues with large offsets, inconsistent with concurrent writes

### Pattern 2: Cursor-Based

```graphql
type Query {
  posts(first: Int, after: String): PostConnection!
}

type PostConnection {
  edges: [PostEdge!]!
  pageInfo: PageInfo!
}

type PostEdge {
  node: Post!
  cursor: String!
}

type PageInfo {
  hasNextPage: Boolean!
  hasPreviousPage: Boolean!
  startCursor: String
  endCursor: String
}

# Query:
query {
  posts(first: 10) {
    edges {
      node { id title }
      cursor
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}

# Next page:
query {
  posts(first: 10, after: "cursor123") {
    edges {
      node { id title }
    }
  }
}
```

**Pros:** Consistent, handles concurrent writes, efficient  
**Cons:** More complex, can't jump to arbitrary page

### Pattern 3: Page Number

```graphql
type Query {
  posts(page: Int = 1, pageSize: Int = 10): PostPage!
}

type PostPage {
  items: [Post!]!
  page: Int!
  pageSize: Int!
  totalPages: Int!
  totalCount: Int!
}

# Query:
query {
  posts(page: 1, pageSize: 10) {
    items { id title }
    totalPages
  }
}
```

**Pros:** Intuitive, shows total pages  
**Cons:** Performance issues with large datasets, inconsistent with writes

---

## 26. Authentication & Authorization

### Pattern 1: Context-Based Auth

```graphql
# In resolver:
const resolvers = {
  Query: {
    me: (parent, args, context) => {
      if (!context.user) {
        throw new Error('Not authenticated');
      }
      return context.user;
    }
  }
}
```

### Pattern 2: Directive-Based Auth

```graphql
directive @auth(requires: Role!) on FIELD_DEFINITION

enum Role {
  ADMIN
  USER
  GUEST
}

type Query {
  users: [User!]! @auth(requires: ADMIN)
  posts: [Post!]!
  me: User! @auth(requires: USER)
}
```

### Pattern 3: Field-Level Auth

```graphql
type User {
  id: ID!
  name: String!
  email: String!     # Only visible to user themselves
  privateData: JSON  # Only visible to admins
}

# In resolver:
const resolvers = {
  User: {
    email: (user, args, context) => {
      if (context.user.id !== user.id && !context.user.isAdmin) {
        return null;
      }
      return user.email;
    }
  }
}
```

---

## 🎓 Summary

### Core Type System

| Concept | Purpose | Example |
|---------|---------|---------|
| **Scalar** | Primitive values | `String`, `Int`, `Boolean` |
| **Object** | Entities | `type User { id: ID! }` |
| **Input** | Mutation arguments | `input CreateUserInput` |
| **Enum** | Fixed values | `enum Status { ACTIVE }` |
| **Interface** | Shared fields | `interface Node { id: ID! }` |
| **Union** | One of several types | `union Result = User | Error` |
| **List** | Arrays | `[Post!]!` |

### Operations

| Operation | Purpose | Side Effects |
|-----------|---------|--------------|
| **Query** | Read data | No |
| **Mutation** | Write data | Yes |
| **Subscription** | Real-time updates | No |

### Key Concepts

- **Nullability** (`!`): Guarantees about data presence
- **Arguments**: Customize field behavior
- **Fragments**: Reusable field selections
- **Variables**: Safe, dynamic queries
- **Directives**: Modify execution (`@include`, `@skip`)
- **Aliases**: Rename fields
- **Introspection**: Self-documenting schema

---

## 📚 Further Learning

1. **GraphQL Specification**: https://spec.graphql.org/
2. **GraphQL Foundation**: https://graphql.org/learn/
3. **Apollo Docs**: https://www.apollographql.com/docs/
4. **How to GraphQL**: https://www.howtographql.com/

---

**This is your complete GraphQL theory reference! Use it alongside the practical examples in LEARNING_GUIDE.md to master GraphQL.** 🚀

