import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const questions = [
  // ===== ALGORITHMS — ARRAYS / TWO POINTERS =====
  {
    title: "Two Sum",
    slug: "two-sum",
    topic: "Hash Maps",
    category: "algorithms",
    difficulty: "easy",
    prompt: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers that add up to \`target\`.

You may assume each input has exactly one solution, and you may not use the same element twice.`,
    examples: `Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
Explanation: nums[0] + nums[1] = 2 + 7 = 9

Input: nums = [3, 2, 4], target = 6
Output: [1, 2]`,
    constraints: `2 <= nums.length <= 10^4
-10^9 <= nums[i] <= 10^9
-10^9 <= target <= 10^9
Only one valid answer exists.`,
    tags: ["array", "hash-map"],
  },
  {
    title: "Container With Most Water",
    slug: "container-with-most-water",
    topic: "Two Pointers",
    category: "algorithms",
    difficulty: "medium",
    prompt: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i\`th line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container that contains the most water. Return the maximum amount of water a container can store.`,
    examples: `Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
Explanation: The lines at index 1 (height 8) and index 8 (height 7) form a container with area min(8,7) * (8-1) = 49.

Input: height = [1,1]
Output: 1`,
    constraints: `n == height.length
2 <= n <= 10^5
0 <= height[i] <= 10^4`,
    tags: ["array", "two-pointers"],
  },
  {
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating",
    topic: "Sliding Window",
    category: "algorithms",
    difficulty: "medium",
    prompt: `Given a string \`s\`, find the length of the longest substring without repeating characters.`,
    examples: `Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with length 3.

Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b" with length 1.

Input: s = "pwwkew"
Output: 3
Explanation: "wke" has length 3.`,
    constraints: `0 <= s.length <= 5 * 10^4
s consists of English letters, digits, symbols and spaces.`,
    tags: ["string", "sliding-window", "hash-map"],
  },
  {
    title: "Find All Anagrams in a String",
    slug: "find-all-anagrams",
    topic: "Sliding Window",
    category: "algorithms",
    difficulty: "medium",
    prompt: `Given two strings \`s\` and \`p\`, return an array of all the start indices of \`p\`'s anagrams in \`s\`. An anagram is a permutation of a string.`,
    examples: `Input: s = "cbaebabacd", p = "abc"
Output: [0, 6]
Explanation:
- s[0..2] = "cba" is an anagram of "abc"
- s[6..8] = "bac" is an anagram of "abc"

Input: s = "abab", p = "ab"
Output: [0, 1, 2]`,
    constraints: `1 <= s.length, p.length <= 3 * 10^4
s and p consist of lowercase English letters.`,
    tags: ["string", "sliding-window"],
  },
  // ===== ALGORITHMS — TREES =====
  {
    title: "Maximum Depth of Binary Tree",
    slug: "max-depth-binary-tree",
    topic: "Binary Trees",
    category: "algorithms",
    difficulty: "easy",
    prompt: `Given the \`root\` of a binary tree, return its maximum depth.

A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.`,
    examples: `Input: root = [3,9,20,null,null,15,7]
Output: 3

Input: root = [1,null,2]
Output: 2`,
    constraints: `The number of nodes in the tree is in the range [0, 10^4].
-100 <= Node.val <= 100`,
    tags: ["tree", "dfs", "bfs"],
  },
  {
    title: "Validate Binary Search Tree",
    slug: "validate-bst",
    topic: "Binary Trees",
    category: "algorithms",
    difficulty: "medium",
    prompt: `Given the root of a binary tree, determine if it is a valid binary search tree (BST).

A valid BST is defined as follows:
- The left subtree of a node contains only nodes with keys less than the node's key.
- The right subtree of a node contains only nodes with keys greater than the node's key.
- Both the left and right subtrees must also be binary search trees.`,
    examples: `Input: root = [2,1,3]
Output: true

Input: root = [5,1,4,null,null,3,6]
Output: false
Explanation: The root node's value is 5, but the right child's value is 4.`,
    constraints: `The number of nodes in the tree is in the range [1, 10^4].
-2^31 <= Node.val <= 2^31 - 1`,
    tags: ["tree", "dfs", "bst"],
  },
  {
    title: "Level Order Traversal of Binary Tree",
    slug: "level-order-traversal",
    topic: "BFS / DFS",
    category: "algorithms",
    difficulty: "medium",
    prompt: `Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).`,
    examples: `Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]

Input: root = [1]
Output: [[1]]

Input: root = []
Output: []`,
    constraints: `The number of nodes in the tree is in the range [0, 2000].
-1000 <= Node.val <= 1000`,
    tags: ["tree", "bfs"],
  },
  // ===== ALGORITHMS — GRAPHS =====
  {
    title: "Number of Islands",
    slug: "number-of-islands",
    topic: "BFS / DFS",
    category: "algorithms",
    difficulty: "medium",
    prompt: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of '1's (land) and '0's (water), return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.`,
    examples: `Input: grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
Output: 1

Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3`,
    constraints: `m == grid.length
n == grid[i].length
1 <= m, n <= 300
grid[i][j] is '0' or '1'.`,
    tags: ["graph", "dfs", "bfs"],
  },
  {
    title: "Course Schedule",
    slug: "course-schedule",
    topic: "BFS / DFS",
    category: "algorithms",
    difficulty: "medium",
    prompt: `There are \`numCourses\` courses labeled from 0 to numCourses-1. You are given an array \`prerequisites\` where \`prerequisites[i] = [a, b]\` indicates you must take course \`b\` first if you want to take course \`a\`.

Return \`true\` if you can finish all courses, otherwise return \`false\`.`,
    examples: `Input: numCourses = 2, prerequisites = [[1,0]]
Output: true
Explanation: Take course 0, then course 1.

Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false
Explanation: Cycle detected — impossible to finish.`,
    constraints: `1 <= numCourses <= 2000
0 <= prerequisites.length <= 5000
All prerequisites pairs are unique.`,
    tags: ["graph", "topological-sort", "cycle-detection"],
  },
  // ===== ALGORITHMS — DYNAMIC PROGRAMMING =====
  {
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    topic: "Dynamic Programming",
    category: "algorithms",
    difficulty: "easy",
    prompt: `You are climbing a staircase. It takes \`n\` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?`,
    examples: `Input: n = 2
Output: 2
Explanation: [1+1, 2]

Input: n = 3
Output: 3
Explanation: [1+1+1, 1+2, 2+1]`,
    constraints: `1 <= n <= 45`,
    tags: ["dp", "memoization"],
  },
  {
    title: "Longest Common Subsequence",
    slug: "longest-common-subsequence",
    topic: "Dynamic Programming",
    category: "algorithms",
    difficulty: "medium",
    prompt: `Given two strings \`text1\` and \`text2\`, return the length of their longest common subsequence. If there is no common subsequence, return 0.

A subsequence does not need to be contiguous.`,
    examples: `Input: text1 = "abcde", text2 = "ace"
Output: 3
Explanation: "ace" is a common subsequence of length 3.

Input: text1 = "abc", text2 = "abc"
Output: 3

Input: text1 = "abc", text2 = "def"
Output: 0`,
    constraints: `1 <= text1.length, text2.length <= 1000
text1 and text2 consist of only lowercase English letters.`,
    tags: ["dp", "string"],
  },
  {
    title: "Coin Change",
    slug: "coin-change",
    topic: "Dynamic Programming",
    category: "algorithms",
    difficulty: "medium",
    prompt: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the fewest number of coins needed to make up that amount. If that amount cannot be made, return -1.`,
    examples: `Input: coins = [1,5,10,25], amount = 36
Output: 3
Explanation: 25 + 10 + 1

Input: coins = [2], amount = 3
Output: -1`,
    constraints: `1 <= coins.length <= 12
1 <= coins[i] <= 2^31 - 1
0 <= amount <= 10^4`,
    tags: ["dp", "bfs"],
  },
  {
    title: "Longest Increasing Subsequence",
    slug: "longest-increasing-subsequence",
    topic: "Dynamic Programming",
    category: "algorithms",
    difficulty: "medium",
    prompt: `Given an integer array \`nums\`, return the length of the longest strictly increasing subsequence.`,
    examples: `Input: nums = [10,9,2,5,3,7,101,18]
Output: 4
Explanation: [2,3,7,101]

Input: nums = [0,1,0,3,2,3]
Output: 4

Input: nums = [7,7,7,7,7,7,7]
Output: 1`,
    constraints: `1 <= nums.length <= 2500
-10^4 <= nums[i] <= 10^4`,
    tags: ["dp", "binary-search"],
  },
  // ===== ALGORITHMS — BINARY SEARCH =====
  {
    title: "Search in Rotated Sorted Array",
    slug: "search-rotated-sorted-array",
    topic: "Binary Search",
    category: "algorithms",
    difficulty: "medium",
    prompt: `There is an integer array \`nums\` sorted in ascending order (with distinct values). The array may have been rotated at an unknown pivot index.

Given the array \`nums\` and an integer \`target\`, return the index of \`target\` if it is in nums, or -1 if it is not.

You must write an algorithm with O(log n) runtime complexity.`,
    examples: `Input: nums = [4,5,6,7,0,1,2], target = 0
Output: 4

Input: nums = [4,5,6,7,0,1,2], target = 3
Output: -1

Input: nums = [1], target = 0
Output: -1`,
    constraints: `1 <= nums.length <= 5000
-10^4 <= nums[i] <= 10^4
All values of nums are unique.`,
    tags: ["binary-search", "array"],
  },
  {
    title: "Find Minimum in Rotated Sorted Array",
    slug: "find-minimum-rotated-sorted",
    topic: "Binary Search",
    category: "algorithms",
    difficulty: "medium",
    prompt: `Suppose an array of length n sorted in ascending order is rotated between 1 and n times. Given the sorted rotated array \`nums\` of unique elements, return the minimum element of this array.

You must write an algorithm that runs in O(log n) time.`,
    examples: `Input: nums = [3,4,5,1,2]
Output: 1

Input: nums = [4,5,6,7,0,1,2]
Output: 0

Input: nums = [11,13,15,17]
Output: 11`,
    constraints: `n == nums.length
1 <= n <= 5000
-5000 <= nums[i] <= 5000
All integers are unique.`,
    tags: ["binary-search", "array"],
  },
  // ===== BACKEND QUESTIONS =====
  {
    title: "Design a Rate Limiter",
    slug: "design-rate-limiter",
    topic: "Rate Limiting",
    category: "backend",
    difficulty: "medium",
    prompt: `Design and implement a token bucket rate limiter for an HTTP API.

Your implementation should:
1. Allow a configurable number of requests per time window (e.g., 100 req/min per user)
2. Return appropriate HTTP headers: X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset
3. Handle concurrent requests safely
4. Be efficient — O(1) per request check

Write the core rate limiter class and explain your choice of algorithm (token bucket vs. leaky bucket vs. sliding window).`,
    examples: `// Example usage:
const limiter = new RateLimiter({ maxTokens: 100, refillRate: 100, windowMs: 60000 });

// Request comes in:
const result = limiter.check(userId);
// result = { allowed: true, remaining: 99, resetAt: 1700000000 }

// After 100 requests in the window:
// result = { allowed: false, remaining: 0, resetAt: 1700000060 }`,
    constraints: `- Must be thread-safe for concurrent requests
- Storage should scale to millions of users (hint: use Redis or in-memory with TTL)
- P99 latency for the check operation must be < 1ms`,
    tags: ["rate-limiting", "system-design", "redis"],
  },
  {
    title: "Design a URL Shortener API",
    slug: "design-url-shortener",
    topic: "REST API Design",
    category: "backend",
    difficulty: "medium",
    prompt: `Design the backend API for a URL shortener service (like bit.ly).

Implement the following:
1. \`POST /shorten\` — accepts a long URL, returns a short code
2. \`GET /:code\` — redirects to the original URL (301 vs 302 — which and why?)
3. \`GET /stats/:code\` — returns click count and metadata

Include: short code generation strategy, database schema, caching layer, and how you'd handle 10,000 redirects/second.`,
    examples: `POST /shorten
Body: { "url": "https://www.example.com/very/long/path?query=value" }
Response: { "shortUrl": "https://short.ly/aX7k2", "code": "aX7k2", "expiresAt": null }

GET /aX7k2
Response: 301 Redirect → https://www.example.com/very/long/path?query=value

GET /stats/aX7k2
Response: { "clicks": 1543, "createdAt": "2024-01-01", "originalUrl": "..." }`,
    constraints: `- Short codes must be unique and collision-resistant
- Redirect latency must be < 10ms (hint: Redis cache)
- The system should handle 100M URLs total`,
    tags: ["rest-api", "database", "caching"],
  },
  {
    title: "Implement JWT Authentication Middleware",
    slug: "jwt-auth-middleware",
    topic: "Authentication Patterns",
    category: "backend",
    difficulty: "medium",
    prompt: `Implement a JWT authentication middleware for an Express.js API.

Requirements:
1. Verify the JWT signature using a secret key
2. Check token expiration
3. Extract the user payload and attach to \`req.user\`
4. Return 401 for invalid/missing tokens
5. Return 403 for expired tokens (so clients can distinguish "re-auth" from "no access")

Also implement a \`refreshToken\` endpoint pattern using short-lived access tokens + long-lived refresh tokens.`,
    examples: `// Middleware usage:
app.get('/protected', authenticateJWT, (req, res) => {
  res.json({ user: req.user });
});

// Request with token:
// Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

// Token expired response:
// 403 { error: "TOKEN_EXPIRED", message: "Access token expired. Use refresh token." }`,
    constraints: `- Use HS256 or RS256 algorithm
- Access tokens expire in 15 minutes
- Refresh tokens expire in 7 days
- Never store passwords in JWT payload`,
    tags: ["auth", "jwt", "middleware"],
  },
  {
    title: "Design a Database Schema for a Twitter Clone",
    slug: "twitter-clone-schema",
    topic: "SQL Queries",
    category: "backend",
    difficulty: "hard",
    prompt: `Design the PostgreSQL schema for a simplified Twitter clone with the following features:
- Users can post tweets (text, up to 280 chars)
- Users can follow other users
- Users have a home timeline (tweets from people they follow)
- Tweets can be liked and retweeted
- Write the SQL for: fetching a user's home timeline (last 20 tweets, paginated)`,
    examples: `-- Expected tables: users, tweets, follows, likes, retweets
-- Timeline query should return tweets sorted by created_at DESC
-- with author info joined

-- Example timeline query result:
-- tweet_id | content | author_name | created_at | like_count | retweet_count
-- 123      | "Hello" | "alice"     | 2024-01-15 | 42         | 7`,
    constraints: `- Timeline query must use an index — no full table scans
- Schema must support cursor-based pagination (not offset)
- Assume 1M users, 100M tweets
- The follows table will have ~500M rows`,
    tags: ["sql", "database-design", "postgresql"],
  },
  {
    title: "Implement a Simple Event Bus",
    slug: "event-bus",
    topic: "Event-Driven Systems",
    category: "backend",
    difficulty: "medium",
    prompt: `Implement a typed, in-process event bus (pub/sub system) in TypeScript.

Requirements:
1. \`on(event, handler)\` — subscribe to an event
2. \`off(event, handler)\` — unsubscribe
3. \`emit(event, payload)\` — publish an event to all subscribers
4. \`once(event, handler)\` — subscribe for a single event only
5. Full TypeScript type safety — the payload type should be inferred from the event name`,
    examples: `type Events = {
  'user:created': { id: string; email: string };
  'order:placed': { orderId: string; total: number };
};

const bus = new EventBus<Events>();

bus.on('user:created', (payload) => {
  console.log(payload.email); // TypeScript knows this is a string
});

bus.emit('user:created', { id: '1', email: 'alice@example.com' });`,
    constraints: `- Must be memory-safe (no leaks if handlers aren't removed)
- Should handle errors in handlers gracefully (don't crash other handlers)
- Consider: sync vs. async handlers`,
    tags: ["typescript", "event-driven", "design-patterns"],
  },
  {
    title: "Write SQL for Analytics Queries",
    slug: "sql-analytics-queries",
    topic: "SQL Queries",
    category: "backend",
    difficulty: "medium",
    prompt: `Given an e-commerce database with tables \`orders\`, \`order_items\`, \`products\`, and \`users\`, write SQL queries for:

1. Monthly revenue for the last 12 months (with running total)
2. Top 10 products by revenue this quarter
3. Customer cohort retention: % of January 2024 customers who also ordered in February 2024

Schema:
- orders(id, user_id, status, created_at, total_amount)
- order_items(id, order_id, product_id, quantity, unit_price)
- products(id, name, category, price)
- users(id, email, created_at)`,
    examples: `-- Expected output for query 1:
-- month       | revenue    | running_total
-- 2024-01     | 45230.00   | 45230.00
-- 2024-02     | 52100.00   | 97330.00
-- ...

-- Query should use window functions (SUM OVER, RANK, etc.)`,
    constraints: `- Use standard SQL (PostgreSQL-compatible)
- No subqueries where CTEs are clearer
- All amounts are in USD cents (integers)`,
    tags: ["sql", "analytics", "window-functions"],
  },
  {
    title: "Implement Retry Logic with Exponential Backoff",
    slug: "retry-exponential-backoff",
    topic: "Microservices Patterns",
    category: "backend",
    difficulty: "medium",
    prompt: `Implement a generic retry utility with exponential backoff and jitter for calling external APIs.

Requirements:
1. Configurable: maxRetries, baseDelay, maxDelay, jitter factor
2. Only retry on transient errors (e.g., 429, 503, network errors) — not on 400, 401, 404
3. Add jitter to prevent thundering herd
4. Return the result on success, throw on final failure
5. Log each retry attempt with attempt number and delay`,
    examples: `const result = await withRetry(
  () => fetch('https://api.example.com/data'),
  {
    maxRetries: 3,
    baseDelay: 500,    // 500ms
    maxDelay: 30000,   // 30s cap
    jitter: true,
  }
);

// Retry delays (approximate with jitter):
// Attempt 1: 500ms ± 25%
// Attempt 2: 1000ms ± 25%
// Attempt 3: 2000ms ± 25%`,
    constraints: `- Must not retry on client errors (4xx except 429)
- Jitter should be ±25% of the calculated delay
- Should be cancellable (accept an AbortSignal)`,
    tags: ["resilience", "async", "api"],
  },
  {
    title: "Implement a Cache with TTL and LRU Eviction",
    slug: "cache-ttl-lru",
    topic: "Caching Strategies",
    category: "backend",
    difficulty: "hard",
    prompt: `Implement an in-memory cache that supports:
1. \`get(key)\` — O(1), returns value or null if expired/missing
2. \`set(key, value, ttlMs)\` — O(1), stores value with TTL
3. \`delete(key)\` — O(1)
4. LRU eviction when capacity is reached
5. Automatic expiry (don't serve expired items even if capacity isn't reached)

This is a combination of an LRU cache and TTL cache.`,
    examples: `const cache = new TTLCache({ capacity: 3 });

cache.set('a', 1, 5000);  // expires in 5s
cache.set('b', 2, 1000);  // expires in 1s
cache.set('c', 3, 10000); // expires in 10s
cache.set('d', 4, 5000);  // evicts 'a' (least recently used)

cache.get('a');   // null (evicted)
cache.get('b');   // 2 (still valid)

// After 1001ms:
cache.get('b');   // null (TTL expired)`,
    constraints: `- All operations must be O(1)
- Use a doubly-linked list + hash map (the classic LRU structure)
- No use of built-in Map for LRU ordering alone`,
    tags: ["data-structures", "caching", "lru"],
  },
  // ===== FRONTEND QUESTIONS =====
  {
    title: "Implement useDebounce Hook",
    slug: "use-debounce-hook",
    topic: "React Hooks",
    category: "frontend",
    difficulty: "easy",
    prompt: `Implement a custom React hook \`useDebounce(value, delay)\` that delays propagating a value until after \`delay\` milliseconds have elapsed since the last change.

Then use it to build a search input that only fires an API call after the user stops typing for 300ms.`,
    examples: `// Usage:
function SearchBar() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      searchAPI(debouncedQuery); // Only called 300ms after typing stops
    }
  }, [debouncedQuery]);

  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}`,
    constraints: `- Must clean up the timeout on unmount and on each change
- The hook must work correctly with React strict mode (double-invocation)
- TypeScript generic: useDebounce<T>(value: T, delay: number): T`,
    tags: ["react", "hooks", "typescript"],
  },
  {
    title: "Build an Infinite Scroll Component",
    slug: "infinite-scroll",
    topic: "React Hooks",
    category: "frontend",
    difficulty: "medium",
    prompt: `Build a React infinite scroll component using the Intersection Observer API (not scroll events).

Requirements:
1. Load the first page of items on mount
2. When a sentinel element at the bottom enters the viewport, load the next page
3. Show a loading skeleton while fetching
4. Handle errors with a retry button
5. Support "end of list" state — stop loading when no more pages exist`,
    examples: `// Usage:
<InfiniteList
  fetchPage={(page) => fetch(\`/api/items?page=\${page}\`).then(r => r.json())}
  renderItem={(item) => <ItemCard key={item.id} item={item} />}
/>

// fetchPage signature:
// page: number → Promise<{ items: Item[], hasMore: boolean }>`,
    constraints: `- Must NOT use the scroll event listener (use IntersectionObserver)
- Loading state should be debounced to avoid flicker on fast connections
- The component must be accessible (announce loading state to screen readers)`,
    tags: ["react", "intersection-observer", "performance"],
  },
  {
    title: "Implement a Virtualized List",
    slug: "virtualized-list",
    topic: "Web Performance",
    category: "frontend",
    difficulty: "hard",
    prompt: `Implement a simple virtualized list in React that can render 100,000 items without performance issues.

The key insight: only render the items currently visible in the viewport (+ a buffer). Calculate which items are visible based on scroll position and item height.

Assume fixed item height for simplicity.`,
    examples: `<VirtualList
  items={hundredThousandItems}
  itemHeight={60}          // fixed height per item
  containerHeight={600}    // viewport height
  renderItem={(item, index) => (
    <div style={{ height: 60 }}>Item {index}: {item.name}</div>
  )}
/>

// Should only render ~12 actual DOM nodes at any time
// regardless of list size`,
    constraints: `- Must render only visible items + 3 buffer items above/below
- Total DOM nodes should be O(viewport / itemHeight), not O(list.length)
- Scroll position must feel native — no jank`,
    tags: ["react", "performance", "virtualization"],
  },
  {
    title: "Build a Form with Complex Validation",
    slug: "form-complex-validation",
    topic: "State Management",
    category: "frontend",
    difficulty: "medium",
    prompt: `Build a multi-step registration form in React without any form library (no react-hook-form, Formik, etc.).

Fields: name (required), email (valid format), password (min 8 chars, 1 uppercase, 1 number), confirm password (must match), and phone (optional, E.164 format if provided).

Requirements:
1. Validate on blur (not on every keystroke)
2. Show error messages below each field
3. The submit button should only be enabled when all required fields are valid
4. On submit, show a loading state and handle API errors`,
    examples: `// Validation rules:
// - email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// - password: at least 8 chars, 1 uppercase, 1 digit
// - confirmPassword: must equal password
// - phone (optional): /^\+[1-9]\d{1,14}$/ (E.164)

// Error display:
// <input className={errors.email ? 'border-red-500' : ''} />
// {errors.email && <p className="error">{errors.email}</p>}`,
    constraints: `- No form libraries — implement validation state from scratch
- Accessibility: form errors must be announced by screen readers (aria-describedby)
- The submit handler must be idempotent (no double-submit)`,
    tags: ["react", "forms", "accessibility"],
  },
  {
    title: "Implement CSS Grid Photo Gallery",
    slug: "css-grid-photo-gallery",
    topic: "CSS Layout",
    category: "frontend",
    difficulty: "easy",
    prompt: `Build a responsive masonry-style photo gallery using CSS Grid.

Requirements:
1. Desktop: 4 columns, tablet: 2 columns, mobile: 1 column
2. Featured images span 2 columns and 2 rows
3. Images fill their grid cells without distortion (object-fit: cover)
4. Smooth hover effect: slight zoom and overlay with title
5. No JavaScript for layout — pure CSS only`,
    examples: `<!-- HTML structure: -->
<div class="gallery">
  <div class="gallery-item featured">
    <img src="..." alt="...">
    <div class="overlay"><h3>Featured Title</h3></div>
  </div>
  <div class="gallery-item">...</div>
  ...
</div>

/* Key CSS: */
.gallery { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.gallery-item.featured { grid-column: span 2; grid-row: span 2; }`,
    constraints: `- Must use CSS Grid, not Flexbox for the main layout
- Images must maintain aspect ratio and fill cells
- Mobile breakpoint at 768px, tablet at 1024px`,
    tags: ["css", "grid", "responsive"],
  },
  {
    title: "Build a TypeScript Generic Data Table",
    slug: "typescript-generic-data-table",
    topic: "TypeScript Generics",
    category: "frontend",
    difficulty: "medium",
    prompt: `Build a fully type-safe, reusable DataTable component in React + TypeScript.

Requirements:
1. The component should be generic over the row type \`T\`
2. Column definitions specify the key (keyof T), header label, and optional render function
3. Support: sorting (click column header), filtering (search box), and pagination
4. The component should infer types — no \`any\` allowed

This is a common interview challenge that tests both TypeScript generics and React patterns.`,
    examples: `interface User { id: number; name: string; email: string; role: 'admin' | 'user'; }

const columns: Column<User>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role', render: (val) => <Badge>{val}</Badge> },
];

<DataTable<User> data={users} columns={columns} pageSize={10} />`,
    constraints: `- TypeScript strict mode (no any, no type assertions)
- Column key must be keyof T — enforced at compile time
- Sorting must be stable (preserve original order for equal values)`,
    tags: ["typescript", "react", "generics"],
  },
  {
    title: "Implement Optimistic UI Updates",
    slug: "optimistic-ui-updates",
    topic: "State Management",
    category: "frontend",
    difficulty: "medium",
    prompt: `Implement a "like" button with optimistic UI updates — the UI updates immediately, then confirms or rolls back based on the server response.

The pattern:
1. User clicks like → immediately update UI (optimistic)
2. Send API request in background
3. On success: keep the optimistic state
4. On failure: roll back to original state + show error

Apply this to a tweet-like feed where multiple items can be liked concurrently.`,
    examples: `// State before click:
{ id: '1', content: 'Hello', liked: false, likeCount: 42 }

// Immediately after click (optimistic):
{ id: '1', content: 'Hello', liked: true, likeCount: 43 }

// If API fails (rollback):
{ id: '1', content: 'Hello', liked: false, likeCount: 42 }
// + show toast: "Failed to like post"`,
    constraints: `- Multiple concurrent likes to different posts must not interfere
- The UI must feel instant — no loading spinner on the like button
- Must handle the case where the user rapidly clicks like/unlike`,
    tags: ["react", "state-management", "ux"],
  },
  {
    title: "Build an Accessible Modal Dialog",
    slug: "accessible-modal-dialog",
    topic: "Accessibility",
    category: "frontend",
    difficulty: "medium",
    prompt: `Build a fully accessible modal dialog component that meets WCAG 2.1 AA standards.

Accessibility requirements:
1. Focus trap — keyboard focus must stay within the modal while open
2. Focus management — focus moves to modal on open, returns to trigger on close
3. Escape key closes the modal
4. \`role="dialog"\`, \`aria-modal="true"\`, \`aria-labelledby\`
5. Background scroll locked while modal is open
6. Click outside modal closes it`,
    examples: `<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm deletion"
  aria-describedby="modal-desc"
>
  <p id="modal-desc">Are you sure you want to delete this item?</p>
  <Button onClick={handleDelete}>Delete</Button>
  <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
</Modal>`,
    constraints: `- Must work with keyboard-only navigation
- Must be tested with a screen reader (describe your testing approach)
- No third-party accessibility libraries — implement from scratch`,
    tags: ["accessibility", "react", "wcag"],
  },
  // ===== NETWORKING QUESTIONS =====
  {
    title: "Explain HTTP/2 vs HTTP/1.1",
    slug: "http2-vs-http1",
    topic: "HTTP & REST",
    category: "networking",
    difficulty: "easy",
    prompt: `Explain the key differences between HTTP/1.1 and HTTP/2.

Your answer should cover:
1. Multiplexing — what problem does it solve?
2. Header compression (HPACK) — why do headers matter?
3. Server push — what is it and when would you use it?
4. Binary protocol vs text protocol — what are the tradeoffs?
5. How does HTTP/2 affect web performance in practice?

Then: implement a simple demonstration showing how HTTP/1.1 and HTTP/2 handle 10 parallel requests differently.`,
    examples: `// HTTP/1.1: Head-of-line blocking
// Request 1 → waits for Response 1
// Request 2 → waits for Response 2
// (or open 6 parallel connections, but still limited)

// HTTP/2: Multiplexing
// All 10 requests sent on one connection, responses interleaved
// Stream 1, Stream 3, Stream 7, Stream 2, Stream 9...`,
    constraints: `- Explain with concrete numbers (HTTP/1.1 = 6 max connections per host)
- Discuss when HTTP/1.1 is still fine (small number of resources)
- Mention HTTP/3 (QUIC) as a bonus`,
    tags: ["http", "performance", "protocols"],
  },
  {
    title: "Design a WebSocket Chat System",
    slug: "websocket-chat-system",
    topic: "WebSockets",
    category: "networking",
    difficulty: "medium",
    prompt: `Design the server-side architecture for a real-time chat application using WebSockets.

Requirements:
1. Users connect and join rooms
2. Messages broadcast to all users in the same room
3. Handle disconnections gracefully (notify room members)
4. Scale to multiple server instances (hint: Redis pub/sub)
5. Message ordering must be preserved within a room

Implement the WebSocket server and the cross-server pub/sub layer.`,
    examples: `// Client sends:
{ type: 'join', room: 'general' }
{ type: 'message', room: 'general', text: 'Hello!' }

// Server broadcasts to room:
{ type: 'message', from: 'alice', room: 'general', text: 'Hello!', ts: 1700000000 }

// On disconnect:
{ type: 'leave', user: 'alice', room: 'general' }`,
    constraints: `- Must handle 10,000 concurrent connections per server
- Redis pub/sub must be used for cross-instance message routing
- Messages must not be lost if a subscriber is briefly disconnected`,
    tags: ["websockets", "real-time", "redis", "scaling"],
  },
  {
    title: "DNS Resolution Deep Dive",
    slug: "dns-resolution",
    topic: "DNS Resolution",
    category: "networking",
    difficulty: "easy",
    prompt: `Explain the complete DNS resolution process when a user types "www.example.com" in their browser.

Walk through every step:
1. Browser cache
2. OS resolver cache
3. Recursive resolver (ISP)
4. Root nameservers
5. TLD nameservers (.com)
6. Authoritative nameservers
7. TTL and caching at each layer

Then explain: what's the difference between A, AAAA, CNAME, MX, and TXT records?`,
    examples: `// Trace a DNS lookup:
$ dig +trace www.example.com

// Step 1: Root servers
// . → 13 root servers worldwide
// Step 2: TLD servers
// .com → Verisign nameservers
// Step 3: Authoritative
// example.com → NS1.example.com
// Step 4: Final answer
// www.example.com. 3600 IN A 93.184.216.34`,
    constraints: `- Explain TTL implications for deployments (why you need to lower TTL before changing IPs)
- Discuss negative caching (NXDOMAIN)
- Bonus: explain DNS-over-HTTPS (DoH) and why it matters for privacy`,
    tags: ["dns", "networking", "protocols"],
  },
  {
    title: "Load Balancing Algorithms",
    slug: "load-balancing-algorithms",
    topic: "Load Balancing",
    category: "networking",
    difficulty: "medium",
    prompt: `Implement and compare three load balancing algorithms:
1. Round Robin — simplest, equal distribution
2. Least Connections — send to server with fewest active connections
3. Consistent Hashing — sticky sessions, good for caching

For each, implement the algorithm and analyze its tradeoffs (when would you use each?).

Also: how does a load balancer perform health checks? What happens when a backend goes down mid-request?`,
    examples: `const servers = ['10.0.0.1', '10.0.0.2', '10.0.0.3'];
const lb = new LoadBalancer(servers, { algorithm: 'round-robin' });

lb.getServer(); // '10.0.0.1'
lb.getServer(); // '10.0.0.2'
lb.getServer(); // '10.0.0.3'
lb.getServer(); // '10.0.0.1' (wraps)

// With consistent hashing (same key → same server):
lb.getServer({ key: 'user:alice' }); // '10.0.0.2' (always)`,
    constraints: `- Consistent hashing should handle node removal without remapping all keys
- Round robin must handle servers with different capacities (weighted round robin)
- Least connections requires O(1) server selection`,
    tags: ["load-balancing", "distributed-systems", "algorithms"],
  },
  {
    title: "Explain TLS Handshake",
    slug: "tls-handshake",
    topic: "HTTP & REST",
    category: "networking",
    difficulty: "medium",
    prompt: `Explain the TLS 1.3 handshake process step by step.

Cover:
1. ClientHello — what's in it?
2. ServerHello + Certificate
3. Certificate verification (chain of trust, CA)
4. Key exchange (Diffie-Hellman, perfect forward secrecy)
5. Application data (symmetric encryption)
6. How TLS 1.3 reduced handshake to 1 RTT (vs TLS 1.2's 2 RTT)

Then: what is a man-in-the-middle attack and how does TLS prevent it?`,
    examples: `// TLS 1.3 handshake (simplified):
Client → Server: ClientHello (supported ciphers, key share)
Server → Client: ServerHello + Certificate + CertificateVerify + Finished
Client → Server: Finished
// Both sides derive symmetric keys
// Total: 1 RTT before application data

// vs TLS 1.2: 2 RTT minimum`,
    constraints: `- Explain asymmetric vs symmetric encryption and why we use both
- Describe certificate pinning and when to use it
- Explain HSTS (HTTP Strict Transport Security)`,
    tags: ["tls", "security", "cryptography"],
  },
  {
    title: "CDN Architecture and Cache Control",
    slug: "cdn-cache-control",
    topic: "CDN & Caching",
    category: "networking",
    difficulty: "medium",
    prompt: `Explain how a Content Delivery Network (CDN) works and how to configure cache control headers correctly.

Cover:
1. How a CDN decides what to cache and for how long
2. Cache-Control directives: max-age, s-maxage, no-cache, no-store, must-revalidate
3. ETags and conditional requests (If-None-Match)
4. Cache invalidation strategies — how do you purge a CDN cache?
5. CDN for API responses vs static assets — different strategies

Then: design the caching strategy for a news website that updates articles frequently but serves millions of readers.`,
    examples: `// Static assets (CSS, JS with content hash in filename):
Cache-Control: public, max-age=31536000, immutable
// "Cache for 1 year, never revalidate"

// HTML pages:
Cache-Control: public, max-age=0, must-revalidate
// "Always revalidate with ETag"

// API responses:
Cache-Control: private, max-age=60
// "User-specific, cache for 1 minute"`,
    constraints: `- Discuss stale-while-revalidate as a performance pattern
- Explain the difference between browser cache and CDN cache
- Discuss cache stampede and how to prevent it`,
    tags: ["cdn", "caching", "http-headers"],
  },
  // ===== BEHAVIORAL QUESTIONS =====
  {
    title: "Tell Me About a Technical Disagreement",
    slug: "technical-disagreement",
    topic: "Behavioral — STAR Method",
    category: "behavioral",
    difficulty: "medium",
    prompt: `Tell me about a time you disagreed with a technical decision made by your team or manager.

Use the STAR method:
- Situation: What was the context and what decision was being made?
- Task: What was your responsibility in this situation?
- Action: How did you handle the disagreement? Did you escalate? Compromise?
- Result: What happened? Did you change your mind? Did the team?

Key things the interviewer is looking for:
- Do you disagree respectfully and constructively?
- Can you back your opinion with data and reasoning?
- Are you willing to defer when appropriate?
- Do you learn from being wrong?`,
    examples: `Strong answer structure:
1. Brief context (1-2 sentences)
2. Your specific concern and WHY (technical reasoning, not opinion)
3. How you raised it (1:1? Group discussion? Written proposal?)
4. What evidence or data you used
5. The outcome (even if you lost — what did you learn?)

Avoid:
- "I was right, they were wrong"
- Vague stories without technical substance
- Stories where you didn't speak up at all`,
    constraints: `Your answer should be 2-3 minutes long when spoken.
Pick a technical disagreement (architecture, tools, process) not a personal conflict.
The best answers show intellectual humility alongside technical confidence.`,
    tags: ["behavioral", "star", "communication"],
  },
  {
    title: "Describe a Project You're Proud Of",
    slug: "project-proud-of",
    topic: "Behavioral — STAR Method",
    category: "behavioral",
    difficulty: "easy",
    prompt: `Tell me about a technical project you're most proud of.

The interviewer wants to understand:
- Your technical depth and ownership
- How you approach ambiguous problems
- The actual impact you created
- How you work with others

Structure your answer to cover:
1. The problem being solved (business context, not just tech)
2. Your specific role and contributions
3. Technical challenges you overcame
4. Measurable outcomes (performance, users, revenue, etc.)
5. What you'd do differently now`,
    examples: `Weak answer: "I built a React app that showed dashboards."

Strong answer: "I led the rebuild of our analytics dashboard which was causing 3s page loads for our largest enterprise clients. I identified that we were fetching all data upfront instead of lazily loading. I implemented virtualization for the data grid, moved aggregations server-side, and added intelligent prefetching. Page loads went from 3s to 200ms, and we retained 2 at-risk enterprise accounts worth $400k ARR."`,
    constraints: `- Lead with impact, not technology
- "I" not "we" — be clear about YOUR contribution
- Include at least one technical detail that shows depth
- The outcome must be concrete and measurable`,
    tags: ["behavioral", "star", "impact"],
  },
  {
    title: "How Do You Handle Ambiguous Requirements?",
    slug: "ambiguous-requirements",
    topic: "Behavioral — STAR Method",
    category: "behavioral",
    difficulty: "medium",
    prompt: `Tell me about a time you were given an ambiguous or incomplete technical requirement and how you handled it.

This question tests:
- Do you ask the right clarifying questions?
- Do you make reasonable assumptions and document them?
- Can you deliver value under uncertainty?
- Do you involve stakeholders appropriately?

Common pitfalls:
- Building the wrong thing because you assumed instead of asking
- Getting paralyzed waiting for perfect requirements
- Over-engineering to cover all possible interpretations`,
    examples: `Scenario: Your PM says "Add analytics to the checkout flow"
with no further detail.

Questions you should ask:
- What decisions will this data drive? (→ determines what to track)
- Who will consume this data? (→ determines the tooling)
- What's the timeline? (→ determines build vs. buy)
- What defines success? (→ determines what metrics matter)

Then: make a proposal with your assumptions clearly stated,
get buy-in, then build.`,
    constraints: `- Show you distinguish between "I need more info" and "I can make a reasonable assumption"
- Demonstrate you document your assumptions for the team
- Include a concrete example with the specific questions you asked`,
    tags: ["behavioral", "star", "product-thinking"],
  },
  {
    title: "Describe Your Debugging Process",
    slug: "debugging-process",
    topic: "Behavioral — STAR Method",
    category: "behavioral",
    difficulty: "easy",
    prompt: `Walk me through how you debug a complex production issue.

This is a process question — the interviewer wants to see your systematic thinking.

Describe your approach to:
1. Initial triage — how do you confirm the issue and assess severity?
2. Hypothesis formation — how do you narrow down the cause?
3. Information gathering — logs, metrics, traces, reproduction
4. Isolation — how do you test your hypothesis?
5. Fix and validation — how do you confirm the fix works?
6. Post-mortem — what do you document?

Then: walk through a real debugging story using this framework.`,
    examples: `A strong story might be:
- Production bug: latency spike only for users in the EU
- Initial hypothesis: network routing? CDN issue? Regional DB replica?
- Traced: increased query time on replica → replica lag → root cause: a migration that forgot an index
- Fix: added index with CONCURRENTLY (no downtime)
- Post-mortem: added query time alerting to catch replica lag early`,
    constraints: `- Use a real production example with actual technical details
- Show that you stay calm under pressure
- Discuss how you communicate status updates during an incident
- Include what you learned / what you changed to prevent recurrence`,
    tags: ["behavioral", "debugging", "incident-response"],
  },
  {
    title: "Tell Me About a Time You Failed",
    slug: "time-you-failed",
    topic: "Behavioral — STAR Method",
    category: "behavioral",
    difficulty: "medium",
    prompt: `Tell me about a significant technical failure or mistake you made. What happened and what did you learn?

This is one of the most revealing interview questions. Interviewers are looking for:
- Honesty and self-awareness (do you own mistakes?)
- Growth mindset (what did you learn and change?)
- Professionalism (how did you handle the aftermath?)
- Maturity (no blame-shifting, proportionate response)

Red flags in answers:
- The "failure" is actually a humble brag
- Blaming others or circumstances entirely
- No clear lesson learned or behavior change
- Failure was trivial (suggests you're hiding the real one)`,
    examples: `Strong answer structure:
1. The failure clearly (what you did or didn't do)
2. The impact (be honest about the scope — users affected, data lost, downtime)
3. What you did to fix it (immediate response)
4. What you changed afterward (process, tooling, habits)
5. The lesson framed as an insight that made you better

Example: "I deployed a schema migration without testing the rollback path. The migration succeeded but blocked reads for 20 minutes. I learned to always have a tested rollback script before any production migration, and I now run all migrations on a staging DB clone first."`,
    constraints: `- The failure must be genuinely yours (not "the team failed")
- Be specific about the impact — numbers if possible
- The lesson must be concrete and have changed your behavior`,
    tags: ["behavioral", "star", "growth-mindset"],
  },
];

async function main() {
  console.log("🌱 Seeding DevDrill questions...");

  // Clear existing questions
  await prisma.questionAttempt.deleteMany();
  await prisma.question.deleteMany();

  for (const q of questions) {
    await prisma.question.create({ data: q });
    process.stdout.write(".");
  }

  console.log(`\n✅ Seeded ${questions.length} questions`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
