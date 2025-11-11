# 🚀 GraphQL Learning Environment

> **A complete, hands-on GraphQL learning platform** - from basics to advanced concepts

---

## 📚 What's Inside?

This project provides a **fully functional GraphQL server** with comprehensive learning resources. Everything you need to master GraphQL in one place!

### 🎯 Learning Resources

| Document | Description | Best For |
|----------|-------------|----------|
| **[GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md)** | Complete theory reference with all concepts | Understanding "what" and "when" |
| **[LEARNING_GUIDE.md](./LEARNING_GUIDE.md)** | Hands-on tutorial with 15 chapters | Learning "how" with examples |
| **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** | Cheat sheet with common queries | Quick lookup while coding |

---

## 🚀 Quick Start

### 1. Start the Server

```bash
npm install
node index.js
```

Server starts at: **http://localhost:4000**
<img width="1494" height="781" alt="Screenshot 2025-11-11 at 10 37 00 AM" src="https://github.com/user-attachments/assets/6cfabf16-8856-40e6-b8b8-3ccd58c995c2" />



### 2. Open Apollo Sandbox

Simply open **http://localhost:4000** in your browser. Apollo Sandbox will load automatically with:
- ✅ Your full schema visible
- ✅ Auto-completion enabled
- ✅ Documentation tab with all types
- ✅ Ready to run queries!

### 3. Run Your First Query

Copy this into the Sandbox:

```graphql
query {
  users {
    name
    age
    posts {
      title
      likes
    }
  }
}
```

Press the **Play** button and see the magic! ✨

---

## 📖 Learning Path

### For Complete Beginners

1. **Start with theory** → Read [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md) sections 1-5
2. **Try basic queries** → Follow Chapter 3-4 in [LEARNING_GUIDE.md](./LEARNING_GUIDE.md)
3. **Experiment** → Modify queries and see what happens
4. **Learn mutations** → Follow Chapter 8 in [LEARNING_GUIDE.md](./LEARNING_GUIDE.md)

### For Those with Some Experience

1. **Review advanced concepts** → [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md) sections 8-9 (Interfaces, Unions)
2. **Try complex queries** → Chapters 7, 11-14 in [LEARNING_GUIDE.md](./LEARNING_GUIDE.md)
3. **Explore patterns** → Sections 23-26 in [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md)

### For Quick Reference

- Need a query example? → [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
- Need to understand a concept? → [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md)
- Need step-by-step guide? → [LEARNING_GUIDE.md](./LEARNING_GUIDE.md)

---

## 🎓 What You'll Learn

### Core Concepts
- ✅ Type System (scalars, objects, enums, interfaces, unions)
- ✅ Nullability and why it matters
- ✅ Lists and their 4 nullability patterns
- ✅ Queries vs Mutations vs Subscriptions
- ✅ Input types for clean APIs

### Advanced Features
- ✅ Fragments for reusable queries
- ✅ Variables for dynamic queries
- ✅ Directives (@include, @skip)
- ✅ Aliases for flexible responses
- ✅ Complex filtering and pagination

### Best Practices
- ✅ Schema design principles
- ✅ Error handling patterns
- ✅ Pagination strategies
- ✅ Authentication & authorization
- ✅ When to use each GraphQL feature

---

## 📊 Current Schema

Your learning environment includes:

### Types
- **User** - 3 users with varying data (including null values for learning!)
- **Post** - 3 posts with different statuses (DRAFT, PUBLISHED)
- **Comment** - 2 comments demonstrating nested relationships
- **Stats** - Aggregated data type

### Enums
- **PostStatus** - DRAFT | PUBLISHED | ARCHIVED
- **UserRole** - ADMIN | MODERATOR | USER | GUEST

### Queries (18 total)
Basic, filtering, search, aggregation, and more!

### Mutations (10 total)
Create, update, delete, and custom actions!

---

## 💡 Key Features for Learning

### 1. Nullability Examples
```graphql
query {
  user(id: "3") {
    name
    age    # Charlie has null age - see nullability in action!
    bio    # Charlie has null bio too!
  }
}
```

### 2. Relationships
```graphql
query {
  user(id: "1") {
    name
    posts {              # One-to-many
      title
      comments {         # Nested relationship
        text
        author {         # Back to User!
          name
        }
      }
    }
  }
}
```

### 3. Complex Filtering
```graphql
query {
  posts(filter: {
    status: PUBLISHED,
    minLikes: 30,
    searchText: "graphql"
  }) {
    title
    likes
  }
}
```

### 4. Mutations with Side Effects
```graphql
mutation {
  likePost(id: "101") {
    id
    likes  # Incremented!
  }
}
```

### 5. Multiple Queries with Aliases
```graphql
query {
  published: posts(filter: { status: PUBLISHED }) { title }
  drafts: posts(filter: { status: DRAFT }) { title }
}
```

---

## 🎯 Example Learning Session

### Session 1: Basics (30 minutes)
1. Read [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md) - Sections 1-5
2. Run basic queries from [LEARNING_GUIDE.md](./LEARNING_GUIDE.md) - Chapters 1-3
3. Experiment with field selection

### Session 2: Relationships (30 minutes)
1. Read [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md) - Section 5 (Object Types)
2. Follow [LEARNING_GUIDE.md](./LEARNING_GUIDE.md) - Chapter 7 (Relationships)
3. Build your own nested queries

### Session 3: Mutations (30 minutes)
1. Read [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md) - Section 16 (Mutations)
2. Follow [LEARNING_GUIDE.md](./LEARNING_GUIDE.md) - Chapter 8 (Mutations)
3. Create, update, and delete data

### Session 4: Advanced Features (45 minutes)
1. Read [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md) - Sections 18-21
2. Follow [LEARNING_GUIDE.md](./LEARNING_GUIDE.md) - Chapters 11-14
3. Use fragments, variables, and directives

### Session 5: Schema Design (30 minutes)
1. Read [GRAPHQL_THEORY.md](./GRAPHQL_THEORY.md) - Sections 23-26
2. Modify `schema.js` to add your own types
3. Implement best practices

---

## 🏗️ Project Structure

```
graphql-mock/
├── index.js                  # Server setup with Apollo Sandbox
├── schema.js                 # Complete GraphQL schema with resolvers
├── package.json              # Dependencies
│
├── README.md                 # This file (overview & quick start)
├── GRAPHQL_THEORY.md         # Complete theory reference (26 sections)
├── LEARNING_GUIDE.md         # Hands-on tutorial (15 chapters)
└── QUICK_REFERENCE.md        # Cheat sheet for quick lookup
```

---

## 🎨 Customizing Your Learning

### Add Your Own Types

Edit `schema.js` to add new types:

```graphql
type Book {
  id: ID!
  title: String!
  author: User!
  isbn: String!
}

type Query {
  books: [Book!]!
  book(id: ID!): Book
}
```

### Modify Existing Data

Change the mock data in `schema.js`:

```javascript
let usersData = [
  { 
    id: "1", 
    name: "Your Name",  // Customize!
    email: "your@email.com",
    // ...
  }
];
```

### Add New Queries

Extend the schema and resolvers:

```graphql
type Query {
  # ... existing queries
  
  usersByAge(minAge: Int!, maxAge: Int!): [User!]!
}
```

---

## 📝 Sample Queries to Try

### Easy
```graphql
{ users { name } }
```

### Medium
```graphql
{
  user(id: "1") {
    name
    posts {
      title
      likes
    }
  }
}
```

### Advanced
```graphql
query GetUserData($userId: ID!, $includeInactive: Boolean = false) {
  user(id: $userId) {
    name
    isActive @include(if: $includeInactive)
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

---

## 🔍 Troubleshooting

### Server won't start?
```bash
# Kill any existing process on port 4000
lsof -ti:4000 | xargs kill -9

# Restart
node index.js
```

### Schema not loading in Sandbox?
1. Hard refresh browser: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
2. Clear browser cache
3. Try incognito/private window
4. Use hosted Sandbox: https://studio.apollographql.com/sandbox/explorer

### Query not working?
1. Check syntax in Apollo Sandbox (has autocomplete!)
2. Compare with examples in [LEARNING_GUIDE.md](./LEARNING_GUIDE.md)
3. Read error message carefully
4. Check field names in Documentation tab

---

## 🎓 Key Takeaways

After completing this learning environment, you'll understand:

✅ **What GraphQL is and why it's useful**  
✅ **How to write queries and mutations**  
✅ **The complete GraphQL type system**  
✅ **Nullability and why it matters**  
✅ **How relationships work in GraphQL**  
✅ **When to use each GraphQL feature**  
✅ **Best practices for schema design**  
✅ **How to handle errors and pagination**  
✅ **Advanced patterns like fragments and directives**  

---

## 🚀 Next Steps

After mastering this environment:

1. **Build a client app** using Apollo Client or Relay
2. **Connect to a real database** instead of mock data
3. **Add authentication** with JWT tokens
4. **Implement subscriptions** for real-time features
5. **Learn GraphQL Federation** for microservices
6. **Deploy to production** (remember to disable introspection!)
7. **Explore GraphQL tools** like Prisma, Hasura, or Postgraphile

---

## 📚 Additional Resources

- **GraphQL Official**: https://graphql.org/
- **Apollo Docs**: https://www.apollographql.com/docs/
- **How to GraphQL**: https://www.howtographql.com/
- **GraphQL Spec**: https://spec.graphql.org/

---

## 💡 Pro Tips

1. **Use the Documentation tab** in Apollo Sandbox - it's your best friend
2. **Autocomplete is powerful** - Press `Cmd+Space` (Mac) or `Ctrl+Space` (Windows)
3. **Start simple** - Don't try to learn everything at once
4. **Experiment freely** - Break things! The data resets on restart
5. **Read error messages** - GraphQL errors are very descriptive
6. **Use variables** - Never hardcode values in production
7. **Think in graphs** - Model your domain as connected entities

---

## 🎉 You're Ready!

Open **http://localhost:4000** and start your GraphQL journey!

**Happy Learning! 🚀**

---

### Document Quick Links

- 📖 [Complete Theory Reference](./GRAPHQL_THEORY.md) - 26 sections covering all concepts
- 🎓 [Hands-on Tutorial](./LEARNING_GUIDE.md) - 15 chapters with examples
- ⚡ [Quick Reference](./QUICK_REFERENCE.md) - Cheat sheet for common queries

---

*Created for learning GraphQL from basics to advanced. Feel free to modify, extend, and experiment!*

