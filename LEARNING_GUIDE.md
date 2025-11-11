# 📚 GraphQL Learning Guide - From Basics to Advanced

Welcome! This is your hands-on GraphQL tutorial. Open **Apollo Sandbox** at `http://localhost:4000` and follow along!

---

## 🎯 Table of Contents

1. [Understanding Nullability](#1-understanding-nullability)
2. [List Handling](#2-list-handling)
3. [Basic Queries](#3-basic-queries)
4. [Field Selection](#4-field-selection)
5. [Query Arguments](#5-query-arguments)
6. [Filtering & Search](#6-filtering--search)
7. [Relationships & Nested Queries](#7-relationships--nested-queries)
8. [Mutations (Write Operations)](#8-mutations-write-operations)
9. [Enums](#9-enums)
10. [Input Types](#10-input-types)
11. [Fragments](#11-fragments)
12. [Aliases](#12-aliases)
13. [Variables](#13-variables)
14. [Directives](#14-directives)
15. [Error Handling](#15-error-handling)
15. [Error Handling](#15-error-handling)

---

## 1️⃣ Understanding Nullability

**Nullability** is one of the most important concepts in GraphQL!

### The `!` Symbol

```graphql
# In the schema:
type User {
  name: String!    # NON-NULLABLE: Always returns a value
  age: Int         # NULLABLE: Can return null
}
```

### Try This:

```graphql
query TestNullability {
  users {
    id
    name      # Always has a value
    age       # Charlie has null age
    bio       # Charlie has null bio
    isActive  # Always has a value (non-nullable Boolean!)
  }
}
```

**Key Learning:**
- Fields with `!` = guaranteed to have a value
- Fields without `!` = might be null
- Charlie has `age: null` and `bio: null` - observe how GraphQL handles this!

---

## 2️⃣ List Handling

Lists can be nullable in **4 different ways**:

```graphql
# Schema examples:
[User]        # Nullable list, nullable items (can return null, or list with nulls)
[User]!       # Non-null list, nullable items (always returns list, items can be null)
[User!]       # Nullable list, non-null items (can return null, but items never null)
[User!]!      # Non-null list, non-null items (always returns list, items never null)
```

### Try This:

```graphql
query ListExamples {
  # This returns [User!]! - non-null list of non-null users
  users {
    id
    name
  }
  
  # This returns [Post!]! - always a list, never null items
  posts {
    id
    title
    tags  # This is also [String!]! - list of non-null strings
  }
  
  # This returns [User!] - nullable list (can be null if user has no friends)
  user(id: "3") {
    name
    friends {  # Charlie has no friends, returns null
      name
    }
  }
}
```

---

## 3️⃣ Basic Queries

### Simple Query

```graphql
query GetAllUsers {
  users {
    id
    name
    email
  }
}
```

### Query with Single Result

```graphql
query GetOneUser {
  user(id: "1") {
    id
    name
    email
    age
  }
}
```

### Query that Returns Null

```graphql
query NonExistentUser {
  user(id: "999") {  # Returns null - user doesn't exist
    id
    name
  }
}
```

**Key Learning:** Single item queries return `null` if not found, list queries return `[]` if empty.

---

## 4️⃣ Field Selection

**GraphQL lets you select ONLY the fields you need!**

### Minimal Query

```graphql
query JustNames {
  users {
    name  # Only get names, nothing else!
  }
}
```

### Mixed Selection

```graphql
query MixedFields {
  user(id: "1") {
    name          # Required field (String!)
    bio           # Optional field (String)
    age           # Optional field (Int)
    isActive      # Required field (Boolean!)
  }
}
```

**Key Learning:** This is GraphQL's superpower - no over-fetching or under-fetching!

---

## 5️⃣ Query Arguments

### Arguments with Different Types

```graphql
# ID argument
query ById {
  user(id: "1") {
    name
  }
}

# String argument
query ByEmail {
  userByEmail(email: "alice@example.com") {
    id
    name
  }
}

# Int arguments with defaults
query WithPagination {
  posts(limit: 2, offset: 0) {
    id
    title
  }
}
```

### Default Values

```graphql
# This uses default limit: 10, offset: 0
query UsingDefaults {
  posts {
    title
  }
}

# This overrides the defaults
query CustomLimits {
  posts(limit: 1, offset: 1) {
    title
  }
}
```

---

## 6️⃣ Filtering & Search

### Simple Search

```graphql
query SearchByName {
  searchUsers(query: "ali") {  # Case insensitive!
    id
    name
    email
  }
}
```

### Complex Filtering with Input Objects

```graphql
query FilterPosts {
  posts(filter: {
    status: PUBLISHED,    # Enum value
    minLikes: 30          # Only posts with 30+ likes
  }) {
    id
    title
    likes
    status
  }
}
```

### Multiple Filters

```graphql
query AdvancedFilter {
  posts(filter: {
    authorId: "1",
    searchText: "graphql",
    status: PUBLISHED
  }) {
    title
    author {
      name
    }
  }
}
```

---

## 7️⃣ Relationships & Nested Queries

**This is where GraphQL shines!** Fetch related data in a single query.

### One-to-Many Relationship

```graphql
query UserWithPosts {
  user(id: "1") {
    name
    posts {           # User HAS MANY posts
      id
      title
      likes
    }
  }
}
```

### Deeply Nested Relationships

```graphql
query DeepNesting {
  posts {
    title
    author {          # Post belongs to User
      name
      friends {       # User has many friends (Users)
        name
      }
    }
    comments {        # Post has many Comments
      text
      author {        # Comment belongs to User
        name
      }
    }
  }
}
```

### Many-to-Many (Friends)

```graphql
query FriendNetwork {
  user(id: "2") {     # Bob
    name
    friends {         # Bob's friends
      name
      friends {       # Friends of Bob's friends!
        name
      }
    }
  }
}
```

**Key Learning:** GraphQL resolves relationships automatically. Notice how you can traverse the graph in any direction!

---

## 8️⃣ Mutations (Write Operations)

Mutations **change data**. They're like POST/PUT/DELETE in REST.

### Create a New User

```graphql
mutation CreateNewUser {
  createUser(input: {
    name: "David"
    email: "david@example.com"
    age: 25
    bio: "New to GraphQL"
  }) {
    id        # Returns the created user
    name
    email
  }
}
```

### Update Existing User

```graphql
mutation UpdateExisting {
  updateUser(id: "1", input: {
    bio: "Updated bio!"
    age: 29
  }) {
    id
    name
    bio
    age
  }
}
```

**Note:** Only the fields you provide will be updated!

### Delete User

```graphql
mutation DeleteUser {
  deleteUser(id: "3")  # Returns true if successful
}
```

### Create a Post

```graphql
mutation CreatePost {
  createPost(input: {
    title: "My New Post"
    content: "Learning GraphQL is fun!"
    authorId: "1"
    status: DRAFT        # Enum value
    tags: ["graphql", "learning"]
  }) {
    id
    title
    status
    author {
      name
    }
  }
}
```

### Like a Post

```graphql
mutation LikePost {
  likePost(id: "101") {
    id
    title
    likes  # Incremented by 1
  }
}
```

### Add Comment

```graphql
mutation AddComment {
  addComment(
    postId: "101"
    text: "Great post!"
    authorId: "2"
  ) {
    id
    text
    author {
      name
    }
    post {
      title
    }
  }
}
```

### Multiple Mutations in One Request

```graphql
mutation MultipleMutations {
  # Like a post
  like: likePost(id: "101") {
    likes
  }
  
  # Add a comment
  comment: addComment(postId: "101", text: "Amazing!", authorId: "1") {
    id
    text
  }
}
```

**Key Learning:** Mutations run **sequentially** (one after another), queries run in parallel!

---

## 9️⃣ Enums

**Enums** are fixed sets of values. Type-safe!

```graphql
query PostsByStatus {
  # Get only drafts
  drafts: posts(filter: { status: DRAFT }) {
    title
    status
  }
  
  # Get only published
  published: posts(filter: { status: PUBLISHED }) {
    title
    status
  }
}
```

**Try this - it will FAIL:**

```graphql
query InvalidEnum {
  posts(filter: { status: INVALID_STATUS }) {  # ERROR!
    title
  }
}
```

**Key Learning:** Enums prevent typos and invalid values. Only `DRAFT`, `PUBLISHED`, or `ARCHIVED` are allowed.

---

## 🔟 Input Types

**Input types** group related arguments together.

### Without Input Type (verbose)

```graphql
mutation CreateUserOldWay {
  createUser(
    name: "Eva"
    email: "eva@example.com"
    age: 30
    bio: "Developer"
  ) {
    id
  }
}
```

### With Input Type (clean)

```graphql
mutation CreateUserClean {
  createUser(input: {
    name: "Eva"
    email: "eva@example.com"
    age: 30
    bio: "Developer"
  }) {
    id
    name
  }
}
```

**Key Learning:** Input types make mutations cleaner and reusable!

---

## 1️⃣1️⃣ Fragments

**Fragments** let you reuse field selections.

### Basic Fragment

```graphql
fragment UserInfo on User {
  id
  name
  email
  age
}

query UsersWithFragment {
  alice: user(id: "1") {
    ...UserInfo    # Spreads all fields from fragment
  }
  
  bob: user(id: "2") {
    ...UserInfo
  }
}
```

### Nested Fragments

```graphql
fragment PostInfo on Post {
  id
  title
  likes
  author {
    ...UserInfo
  }
}

fragment UserInfo on User {
  name
  email
}

query PostsWithFragments {
  posts {
    ...PostInfo
  }
}
```

### Inline Fragments (for interfaces/unions)

```graphql
query WithInlineFragment {
  users {
    name
    ... on User {    # Inline fragment
      email
      bio
    }
  }
}
```

---

## 1️⃣2️⃣ Aliases

**Aliases** let you rename fields or query the same field multiple times.

### Renaming Fields

```graphql
query WithAliases {
  users {
    userId: id         # Rename 'id' to 'userId'
    fullName: name     # Rename 'name' to 'fullName'
    emailAddress: email
  }
}
```

### Query Same Field Multiple Times

```graphql
query MultipleQueries {
  alice: user(id: "1") {
    name
    email
  }
  
  bob: user(id: "2") {
    name
    email
  }
  
  charlie: user(id: "3") {
    name
    isActive
  }
}
```

### Complex Aliases

```graphql
query ComplexAliases {
  # Get published posts
  publishedPosts: posts(filter: { status: PUBLISHED }) {
    title
  }
  
  # Get draft posts
  draftPosts: posts(filter: { status: DRAFT }) {
    title
  }
  
  # Get posts with many likes
  popularPosts: posts(filter: { minLikes: 30 }) {
    title
    likes
  }
}
```

---

## 1️⃣3️⃣ Variables

**Variables** make queries reusable and safe from injection attacks.

### Basic Variable

```graphql
query GetUserById($userId: ID!) {
  user(id: $userId) {
    name
    email
  }
}

# Variables (bottom panel in Sandbox):
{
  "userId": "1"
}
```

### Multiple Variables

```graphql
query SearchAndFilter($searchQuery: String!, $limit: Int) {
  searchUsers(query: $searchQuery) {
    name
  }
  
  posts(limit: $limit) {
    title
  }
}

# Variables:
{
  "searchQuery": "ali",
  "limit": 2
}
```

### Variable with Default Value

```graphql
query GetPosts($limit: Int = 5, $offset: Int = 0) {
  posts(limit: $limit, offset: $offset) {
    title
  }
}

# Variables (optional, will use defaults):
{
  "limit": 3
}
```

### Input Type Variable

```graphql
mutation CreateUserWithVar($userData: CreateUserInput!) {
  createUser(input: $userData) {
    id
    name
    email
  }
}

# Variables:
{
  "userData": {
    "name": "Frank",
    "email": "frank@example.com",
    "age": 35
  }
}
```

---

## 1️⃣4️⃣ Directives

**Directives** change query execution. Built-in: `@include`, `@skip`

### @include Directive

```graphql
query ConditionalFields($includeEmail: Boolean!) {
  users {
    name
    email @include(if: $includeEmail)  # Only include if true
    age
  }
}

# Variables:
{
  "includeEmail": true   # Change to false to exclude email
}
```

### @skip Directive

```graphql
query SkipFields($skipBio: Boolean!) {
  users {
    name
    email
    bio @skip(if: $skipBio)  # Skip if true
  }
}

# Variables:
{
  "skipBio": false   # Change to true to skip bio
}
```

### Combined Directives

```graphql
query DynamicQuery(
  $includePosts: Boolean!,
  $skipInactive: Boolean!
) {
  users {
    name
    isActive @skip(if: $skipInactive)
    posts @include(if: $includePosts) {
      title
    }
  }
}

# Variables:
{
  "includePosts": true,
  "skipInactive": false
}
```

---

## 1️⃣5️⃣ Error Handling

### Null Handling

```graphql
query TestNullHandling {
  # This returns null (user doesn't exist)
  nonExistent: user(id: "999") {
    id
    name
  }
  
  # This succeeds
  existing: user(id: "1") {
    id
    name
  }
}
```

**Result:**
```json
{
  "data": {
    "nonExistent": null,
    "existing": { "id": "1", "name": "Alice" }
  }
}
```

### Mutation Errors

```graphql
mutation WillFail {
  updateUser(id: "999", input: { name: "Test" }) {
    id
    name
  }
}
```

**Result:**
```json
{
  "errors": [
    {
      "message": "User with ID 999 not found",
      "path": ["updateUser"]
    }
  ],
  "data": {
    "updateUser": null
  }
}
```

---

## 🎓 Advanced Exercises

Try building these queries yourself:

### Exercise 1: Complex Nested Query
Get all published posts with their authors, comments, and comment authors.

<details>
<summary>Solution</summary>

```graphql
query ComplexNested {
  posts(filter: { status: PUBLISHED }) {
    title
    likes
    author {
      name
      email
    }
    comments {
      text
      likes
      author {
        name
      }
    }
  }
}
```
</details>

### Exercise 2: Create User and Post
Create a user, then create a post for that user.

<details>
<summary>Solution</summary>

```graphql
mutation CreateUserAndPost {
  # First create user
  newUser: createUser(input: {
    name: "Grace"
    email: "grace@example.com"
  }) {
    id
    name
  }
}

# Then use the returned ID to create a post:
mutation CreatePostForGrace {
  createPost(input: {
    title: "My First Post"
    content: "Hello world!"
    authorId: "4"  # Use the ID from previous mutation
  }) {
    id
    title
    author {
      name
    }
  }
}
```
</details>

### Exercise 3: Statistics Dashboard
Get comprehensive stats about the system.

<details>
<summary>Solution</summary>

```graphql
query Dashboard {
  stats {
    totalUsers
    totalPosts
    totalComments
    activeUsers
    publishedPosts
  }
  
  recentPosts: posts(limit: 5) {
    title
    likes
    author {
      name
    }
  }
  
  topUsers: activeUsers {
    name
    posts {
      id
    }
  }
}
```
</details>

---

## 🚀 Next Steps

1. **Try every query in this guide** in Apollo Sandbox
2. **Modify the schema** - add new fields, types, or relationships
3. **Experiment with errors** - see what happens when you break things
4. **Build a real client** - use Apollo Client or another GraphQL client
5. **Learn about subscriptions** - real-time data
6. **Explore federation** - combining multiple GraphQL services

---

## 📖 Key Takeaways

✅ **Nullability** - `!` means required, no `!` means optional  
✅ **Lists** - 4 types of list nullability  
✅ **Queries** - Read data, ask for exactly what you need  
✅ **Mutations** - Write data, run sequentially  
✅ **Relationships** - Nest queries to get related data  
✅ **Fragments** - Reuse field selections  
✅ **Variables** - Make queries dynamic and safe  
✅ **Aliases** - Rename fields or query the same field multiple times  
✅ **Directives** - Conditionally include/exclude fields  
✅ **Enums** - Type-safe fixed values  

---

## 💡 Pro Tips

1. **Use the Docs tab** in Apollo Sandbox - it shows your entire schema
2. **Cmd+Space** (Mac) or **Ctrl+Space** (Windows) - autocomplete in Sandbox
3. **Always think about nullability** when designing schemas
4. **Use fragments** for consistency across queries
5. **Use variables** instead of hardcoded values
6. **Keep mutations focused** - one action per mutation

---

**Happy Learning! 🎉**

Open `http://localhost:4000` and start experimenting!

