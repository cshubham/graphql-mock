# 🚀 GraphQL Quick Reference Card

## 📍 Start Here
```bash
node index.js
# Then open: http://localhost:4000
```

---

## 🔑 Key Concepts Cheat Sheet

### Nullability
```graphql
String    # Nullable (can be null)
String!   # Non-nullable (always has value)
[String]  # Nullable list, nullable items
[String]! # Non-null list, nullable items
[String!] # Nullable list, non-null items
[String!]!# Non-null list, non-null items
```

### Basic Scalars
- `ID` - Unique identifier
- `String` - Text
- `Int` - Integer number
- `Float` - Decimal number
- `Boolean` - true/false

---

## 💡 Quick Start Queries

### 1. Get All Users
```graphql
query {
  users {
    id
    name
    email
    age
  }
}
```

### 2. Get User by ID
```graphql
query {
  user(id: "1") {
    name
    email
  }
}
```

### 3. Filter Posts
```graphql
query {
  posts(filter: { status: PUBLISHED, minLikes: 30 }) {
    title
    likes
  }
}
```

### 4. Nested Relationships
```graphql
query {
  user(id: "1") {
    name
    posts {
      title
      comments {
        text
        author {
          name
        }
      }
    }
  }
}
```

### 5. Search Users
```graphql
query {
  searchUsers(query: "ali") {
    name
    email
  }
}
```

---

## 🔨 Quick Start Mutations

### 1. Create User
```graphql
mutation {
  createUser(input: {
    name: "John"
    email: "john@example.com"
    age: 30
  }) {
    id
    name
  }
}
```

### 2. Update User
```graphql
mutation {
  updateUser(id: "1", input: {
    age: 29
    bio: "Updated bio"
  }) {
    id
    name
    age
    bio
  }
}
```

### 3. Create Post
```graphql
mutation {
  createPost(input: {
    title: "My New Post"
    content: "Hello GraphQL!"
    authorId: "1"
    status: PUBLISHED
  }) {
    id
    title
    status
  }
}
```

### 4. Like a Post
```graphql
mutation {
  likePost(id: "101") {
    id
    title
    likes
  }
}
```

### 5. Add Comment
```graphql
mutation {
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
  }
}
```

---

## 🎯 Advanced Patterns

### Using Variables
```graphql
query GetUser($userId: ID!) {
  user(id: $userId) {
    name
    email
  }
}

# Variables panel:
{
  "userId": "1"
}
```

### Using Fragments
```graphql
fragment UserInfo on User {
  id
  name
  email
}

query {
  alice: user(id: "1") {
    ...UserInfo
  }
  bob: user(id: "2") {
    ...UserInfo
  }
}
```

### Using Aliases
```graphql
query {
  published: posts(filter: { status: PUBLISHED }) {
    title
  }
  drafts: posts(filter: { status: DRAFT }) {
    title
  }
}
```

### Using Directives
```graphql
query GetUser($includeEmail: Boolean!) {
  users {
    name
    email @include(if: $includeEmail)
  }
}

# Variables:
{ "includeEmail": true }
```

---

## 📊 Useful Queries

### Get Statistics
```graphql
query {
  stats {
    totalUsers
    totalPosts
    totalComments
    activeUsers
    publishedPosts
  }
}
```

### Get Active Users Only
```graphql
query {
  activeUsers {
    id
    name
    isActive
  }
}
```

### Pagination
```graphql
query {
  posts(limit: 5, offset: 0) {
    id
    title
  }
}
```

### Complex Filter
```graphql
query {
  posts(filter: {
    authorId: "1"
    status: PUBLISHED
    searchText: "graphql"
    minLikes: 20
  }) {
    title
    likes
    author {
      name
    }
  }
}
```

---

## 🎓 Learning Path

1. ✅ **Start with basic queries** (users, user)
2. ✅ **Try field selection** (pick only fields you need)
3. ✅ **Explore nullability** (see Charlie's null age/bio)
4. ✅ **Test relationships** (user → posts → comments)
5. ✅ **Try filtering** (posts by status, search users)
6. ✅ **Create mutations** (create, update, delete)
7. ✅ **Use variables** (make queries reusable)
8. ✅ **Try fragments** (reuse field selections)
9. ✅ **Use directives** (@include, @skip)
10. ✅ **Build complex queries** (nested data with filtering)

---

## 📖 Schema Overview

### Types
- **User** - Basic user with posts and friends
- **Post** - Blog post with author and comments
- **Comment** - Comment on a post
- **Stats** - System statistics

### Enums
- **PostStatus** - DRAFT, PUBLISHED, ARCHIVED
- **UserRole** - ADMIN, MODERATOR, USER, GUEST

### Queries (18 total)
- users, user, userByEmail
- posts, postsByAuthor, post
- searchUsers, activeUsers
- userCount, postCount, stats

### Mutations (10 total)
- createUser, updateUser, deleteUser, toggleUserActive
- createPost, publishPost, likePost
- addComment, addFriend

---

## 💡 Pro Tips

1. **Use Apollo Sandbox Docs tab** - Shows all available queries/mutations
2. **Autocomplete with Cmd+Space** (Mac) or Ctrl+Space (Windows)
3. **Always think nullability** - Field can be null unless marked with `!`
4. **Fragments save time** - Reuse common field selections
5. **Variables are safer** - Don't hardcode values
6. **Test error cases** - Query non-existent IDs, see what happens
7. **Explore relationships** - GraphQL's superpower!
8. **Check the schema** - Everything is self-documented

---

## 🔍 Example Learning Session

Try this progression:

```graphql
# 1. Simple query
{ users { name } }

# 2. Add more fields
{ users { name email age bio } }

# 3. Observe null values (Charlie)
{ user(id: "3") { name age bio } }

# 4. Add relationships
{ users { name posts { title } } }

# 5. Deep nesting
{ users { name posts { title comments { text author { name } } } } }

# 6. Filter data
{ posts(filter: { status: PUBLISHED }) { title } }

# 7. Create something
mutation { createUser(input: { name: "Test", email: "test@example.com" }) { id name } }

# 8. Query what you created
{ users { name } }
```

---

## 🚨 Common Errors

### Error: Field must have selection
```graphql
# ❌ Wrong
{ user(id: "1") }

# ✅ Correct
{ user(id: "1") { name } }
```

### Error: Cannot return null for non-nullable
```graphql
# If a field is String!, it cannot be null
# This is enforced by your resolvers
```

### Error: Unknown field
```graphql
# ❌ Wrong
{ users { fullName } }

# ✅ Correct - only use fields in schema
{ users { name } }
```

---

**For full tutorial, see `LEARNING_GUIDE.md`**

**Your server:** `http://localhost:4000`

**Happy GraphQL Learning! 🎉**

