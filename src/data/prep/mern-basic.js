export const QUESTIONS = [
  {
    id: "mern-basic-001",
    number: 1,
    topic: "MongoDB Fundamentals",
    question: "What is a document in MongoDB, and how does BSON differ from JSON?",
    answer:
      "A document is the basic unit of data in MongoDB, stored as field-value pairs similar to a JavaScript object. Internally, MongoDB stores documents in BSON (Binary JSON), which extends JSON with additional data types like ObjectId, Date, Int32, Int64, Decimal128, and Binary data, while enabling faster traversal and encoding.",
    code: `{
  "_id": { "$oid": "66f1a2b3c4d5e6f7a8b9c0d1" },
  "username": "ananya_dev",
  "age": 26,
  "isActive": true,
  "roles": ["user", "editor"],
  "createdAt": { "$date": "2026-01-15T10:30:00Z" }
}`,
    language: "json",
    keyTakeaway: "MongoDB documents use BSON internally, supporting richer data types and faster binary parsing than plain text JSON."
  },
  {
    id: "mern-basic-002",
    number: 2,
    topic: "MongoDB Fundamentals",
    question: "How do MongoDB databases, collections, and documents map to relational database concepts?",
    answer:
      "A MongoDB database is a container for collections, roughly analogous to a SQL database. A collection groups related documents together, similar to a SQL table, except documents in the same collection do not strictly require identical fields. Each document corresponds to a row, and each field corresponds to a column.",
    keyTakeaway: "Database -> Database, Collection -> Table (schema-flexible), Document -> Row, Field -> Column."
  },
  {
    id: "mern-basic-003",
    number: 3,
    topic: "MongoDB Fundamentals",
    question: "What is an ObjectId in MongoDB, and what information is encoded inside its 12 bytes?",
    answer:
      "ObjectId is MongoDB's default 12-byte unique identifier for the `_id` field. It consists of a 4-byte Unix timestamp (seconds since epoch), a 5-byte random value unique to the machine/process, and a 3-byte incrementing counter initialized to a random value. Because it begins with a timestamp, ObjectIds are roughly sortable by creation time.",
    code: `import { ObjectId } from "mongodb";

const id = new ObjectId();
console.log(id.toString());     // 24-char hex string
console.log(id.getTimestamp()); // Date extracted from first 4 bytes`,
    language: "javascript",
    keyTakeaway: "An ObjectId is 12 bytes (4-byte timestamp + 5-byte random + 3-byte counter) and provides `getTimestamp()` out of the box."
  },
  {
    id: "mern-basic-004",
    number: 4,
    topic: "MongoDB Fundamentals",
    question: "What is the difference between `insertOne()` and `insertMany()` in MongoDB?",
    answer:
      "`insertOne()` inserts a single document and returns an acknowledgement with `insertedId`. `insertMany()` accepts an array of documents and inserts them in a single network round-trip, returning `insertedIds`. By default `insertMany()` is ordered (`ordered: true`), stopping on the first error; setting `ordered: false` lets remaining valid documents insert even if one fails.",
    code: `await db.collection("users").insertOne({ name: "Rohan", role: "member" });

await db.collection("users").insertMany(
  [
    { name: "Meera", role: "admin" },
    { name: "Kabir", role: "member" }
  ],
  { ordered: false }
);`,
    language: "javascript",
    keyTakeaway: "Use `insertMany()` for batch inserts to reduce round-trips, and pass `{ ordered: false }` if partial success is acceptable."
  },
  {
    id: "mern-basic-005",
    number: 5,
    topic: "MongoDB Fundamentals",
    question: "How do `find()` and `findOne()` differ, and how do projections work?",
    answer:
      "`find()` returns a cursor pointing to all matching documents, allowing chaining like `.sort()`, `.limit()`, or `.toArray()`, whereas `findOne()` immediately returns the first matching document (or `null`). A projection (second argument) controls which fields are returned (`1` to include, `0` to exclude). Except for `_id`, you cannot mix inclusion and exclusion in the same projection.",
    code: `// Return only name and email, excluding _id
const user = await db.collection("users").findOne(
  { email: "meera@example.com" },
  { projection: { name: 1, email: 1, _id: 0 } }
);`,
    language: "javascript",
    keyTakeaway: "`find()` returns a cursor while `findOne()` returns a single document or `null`; projections cannot mix `1` and `0` except for `_id`."
  },
  {
    id: "mern-basic-006",
    number: 6,
    topic: "MongoDB Fundamentals",
    question: "Which comparison query operators are most commonly used in MongoDB?",
    answer:
      "MongoDB provides `$eq` (equal), `$ne` (not equal), `$gt` (greater than), `$gte` (greater than or equal), `$lt` (less than), `$lte` (less than or equal), `$in` (matches any value in an array), and `$nin` (matches none of the values in an array).",
    code: `const products = await db.collection("products").find({
  price: { $gte: 500, $lte: 2000 },
  category: { $in: ["electronics", "accessories"] },
  inStock: { $ne: false }
}).toArray();`,
    language: "javascript",
    keyTakeaway: "Range and set filtering use operators like `$gte`, `$lte`, `$ne`, `$in`, and `$nin` inside field filter objects."
  },
  {
    id: "mern-basic-007",
    number: 7,
    topic: "MongoDB Fundamentals",
    question: "When do you need `$and` vs implicit AND, and how does `$or` work in MongoDB queries?",
    answer:
      "Multiple keys in a single query object form an implicit AND. You need explicit `$and` when applying multiple conditions or operators that would otherwise overwrite the same key in a JavaScript object (such as two `$or` clauses). `$or` accepts an array of filter expressions and matches documents satisfying at least one expression.",
    code: `const orders = await db.collection("orders").find({
  $and: [
    { $or: [{ status: "pending" }, { status: "processing" }] },
    { $or: [{ total: { $gt: 100 } }, { priority: true }] }
  ]
}).toArray();`,
    language: "javascript",
    keyTakeaway: "Use explicit `$and` when combining multiple conditions on the same key (like two `$or` blocks) to avoid key collisions."
  },
  {
    id: "mern-basic-008",
    number: 8,
    topic: "MongoDB Fundamentals",
    question: "Why should you use update operators like `$set`, `$unset`, and `$inc` in `updateOne()`?",
    answer:
      "Update methods require atomic update operators (`$set` to set/add fields, `$unset` to remove fields, `$inc` to increment/decrement numbers). Passing a plain object without operators in `updateOne()` throws an error in modern MongoDB drivers (and in legacy APIs would replace the entire document, losing other fields).",
    code: `await db.collection("posts").updateOne(
  { _id: postId },
  {
    $set: { published: true },
    $inc: { views: 1 },
    $unset: { draftNotes: "" }
  }
);`,
    language: "javascript",
    keyTakeaway: "Use `$set`, `$unset`, and `$inc` for partial updates so existing fields remain intact and numeric increments stay atomic."
  },
  {
    id: "mern-basic-009",
    number: 9,
    topic: "MongoDB Fundamentals",
    question: "What is the difference between `updateOne()` and `replaceOne()`?",
    answer:
      "`updateOne()` uses update operators (`$set`, `$inc`, etc.) to modify specific fields while keeping untouched fields intact. `replaceOne()` takes a full replacement document (without update operators) and overwrites the entire document except its `_id`, removing any old fields omitted from the new document.",
    keyTakeaway: "`updateOne()` patches fields using operators; `replaceOne()` swaps the entire document body while preserving `_id`."
  },
  {
    id: "mern-basic-010",
    number: 10,
    topic: "MongoDB Fundamentals",
    question: "How do `deleteOne()` and `deleteMany()` work, and how can you safely delete a specific document?",
    answer:
      "`deleteOne(filter)` deletes at most the first document matching the filter, while `deleteMany(filter)` removes all matching documents. Passing an empty filter `{}` to `deleteMany({})` deletes every document in the collection, so always validate filters (ideally targeting `_id`) before executing deletes.",
    code: `const result = await db.collection("sessions").deleteMany({
  expiresAt: { $lt: new Date() }
});
console.log(result.deletedCount);`,
    language: "javascript",
    keyTakeaway: "Target unique `_id` for single deletes and never pass an unvalidated or empty `{}` filter to `deleteMany()`."
  },
  {
    id: "mern-basic-011",
    number: 11,
    topic: "MongoDB Fundamentals",
    question: "What does `upsert: true` do in MongoDB update operations?",
    answer:
      "When `upsert: true` is passed as an option to `updateOne()`, `updateMany()`, or `replaceOne()`, MongoDB updates the matching document if one exists, or inserts a new document combining the filter fields and the update operations if no document matches.",
    code: `await db.collection("pageViews").updateOne(
  { path: "/pricing" },
  { $inc: { count: 1 }, $setOnInsert: { createdAt: new Date() } },
  { upsert: true }
);`,
    language: "javascript",
    keyTakeaway: "`upsert: true` performs an atomic update-or-insert, often paired with `$setOnInsert` for fields needed only on creation."
  },
  {
    id: "mern-basic-012",
    number: 12,
    topic: "MongoDB Fundamentals",
    question: "What is the difference between `countDocuments()` and `estimatedDocumentCount()`?",
    answer:
      "`countDocuments(filter)` runs an accurate count matching an optional query filter and respects active transactions, which can scan an index or collection. `estimatedDocumentCount()` ignores filters and reads collection metadata in O(1) time, making it instant for approximate total counts on large collections.",
    keyTakeaway: "Use `countDocuments(filter)` for accurate filtered counts and `estimatedDocumentCount()` for fast unfiltered collection totals."
  },
  {
    id: "mern-basic-013",
    number: 13,
    topic: "MongoDB Fundamentals",
    question: "How do `sort()`, `skip()`, and `limit()` work together on a MongoDB cursor?",
    answer:
      "Regardless of the order you chain them on a cursor, MongoDB always executes `sort()` first, then `skip()`, and finally `limit()`. Using `1` sorts ascending and `-1` sorts descending. Large `skip()` values can become slow because MongoDB still scans and discards skipped documents.",
    code: `const page2 = await db.collection("articles")
  .find({ published: true })
  .sort({ createdAt: -1 })
  .skip(10)
  .limit(10)
  .toArray();`,
    language: "javascript",
    keyTakeaway: "MongoDB always applies `sort` -> `skip` -> `limit`, and deep `skip()` offsets degrade performance on large datasets."
  },
  {
    id: "mern-basic-014",
    number: 14,
    topic: "MongoDB Fundamentals",
    question: "When should you embed documents vs reference documents in MongoDB?",
    answer:
      "Embed subdocuments when data has a one-to-one or small one-to-few relationship, is queried together, and doesn't grow unboundedly (e.g., a user's shipping addresses). Reference documents by `_id` when data is shared across many parents, updated independently, or could grow unboundedly (e.g., thousands of comments or orders), avoiding the 16 MB BSON document limit.",
    keyTakeaway: "Embed data accessed together with bounded size; reference shared or unbounded collections to avoid exceeding the 16 MB limit."
  },
  {
    id: "mern-basic-015",
    number: 15,
    topic: "MongoDB Fundamentals",
    question: "How do `$push`, `$addToSet`, and `$pull` modify arrays in MongoDB?",
    answer:
      "`$push` appends a value to an array even if it already exists. `$addToSet` appends a value only if it is not already present, maintaining uniqueness like a set. `$pull` removes all array elements matching a specified value or condition.",
    code: `await db.collection("users").updateOne(
  { _id: userId },
  {
    $addToSet: { tags: "mern" },
    $pull: { notifications: { read: true } }
  }
);`,
    language: "javascript",
    keyTakeaway: "Use `$addToSet` to avoid duplicates, `$push` to always append, and `$pull` to remove matching array items."
  },
  {
    id: "mern-basic-016",
    number: 16,
    topic: "MongoDB Fundamentals",
    question: "How do you query fields inside nested subdocuments in MongoDB?",
    answer:
      "Use dot notation wrapped in quotes (e.g., `'address.city'`) to match specific fields inside an embedded object without needing to match the entire subdocument object verbatim.",
    code: `const mumbaiUsers = await db.collection("users").find({
  "address.city": "Mumbai",
  "address.zip": { $exists: true }
}).toArray();`,
    language: "javascript",
    keyTakeaway: "Quoted dot notation (`'parent.child'`) queries nested fields directly without requiring an exact full-object match."
  },
  {
    id: "mern-basic-017",
    number: 17,
    topic: "MongoDB Fundamentals",
    question: "Why is `$elemMatch` important when querying arrays of objects in MongoDB?",
    answer:
      "Without `$elemMatch`, specifying two conditions on an array of objects (`'items.qty': { $gt: 2 }, 'items.price': { $lt: 10 }`) matches if *any* element satisfies condition A and *any other* element satisfies condition B. `$elemMatch` ensures a *single* array element satisfies all conditions simultaneously.",
    code: `// Matches orders where ONE item has qty > 2 AND price < 10
const orders = await db.collection("orders").find({
  items: { $elemMatch: { qty: { $gt: 2 }, price: { $lt: 10 } } }
}).toArray();`,
    language: "javascript",
    keyTakeaway: "Use `$elemMatch` when multiple criteria must hold for the exact same element inside an array of subdocuments."
  },
  {
    id: "mern-basic-018",
    number: 18,
    topic: "MongoDB Fundamentals",
    question: "What does the `mongodb+srv://` connection string format signify?",
    answer:
      "The `mongodb+srv://` scheme tells the MongoDB driver to look up DNS SRV and TXT records for the hostname to automatically discover all replica set nodes and default connection options (such as `authSource` and TLS), simplifying MongoDB Atlas connection strings.",
    code: `// Stored in .env, never hardcoded in source control
MONGODB_URI=mongodb+srv://appUser:secret@cluster0.abcde.mongodb.net/prepgram?retryWrites=true&w=majority`,
    language: "bash",
    keyTakeaway: "`mongodb+srv://` uses DNS SRV/TXT discovery to resolve replica set hosts and TLS defaults automatically."
  },
  {
    id: "mern-basic-019",
    number: 19,
    topic: "MongoDB Fundamentals",
    question: "What rules apply to the `_id` field in every MongoDB document?",
    answer:
      "Every document in a collection must have a unique `_id` field, which acts as the primary key and automatically gets a unique index. If you omit `_id` on insert, MongoDB generates an ObjectId. Once a document is inserted, its `_id` is immutable and cannot be changed via `updateOne()` or `replaceOne()`.",
    keyTakeaway: "`_id` is mandatory, uniquely indexed by default, auto-generated as an ObjectId if omitted, and immutable once stored."
  },
  {
    id: "mern-basic-020",
    number: 20,
    topic: "MongoDB Fundamentals",
    question: "What happens when you query `{ field: null }` vs `{ field: { $exists: true, $eq: null } }`?",
    answer:
      "In MongoDB, `{ field: null }` matches documents where `field` has the value `null` AND documents that do not contain `field` at all. To match only documents where the key explicitly exists with a `null` value, combine `$exists: true` or `$type: 'null'`.",
    code: `// Only documents that actually have deletedAt: null
const active = await db.collection("users").find({
  deletedAt: { $type: "null" }
}).toArray();`,
    language: "javascript",
    keyTakeaway: "`{ field: null }` matches both explicit `null` values and missing fields; use `$type: 'null'` or `$exists: true` to distinguish them."
  },
  {
    id: "mern-basic-021",
    number: 21,
    topic: "MongoDB Fundamentals",
    question: "How does `findOneAndUpdate()` differ from `updateOne()`, and what does `returnDocument: 'after'` do?",
    answer:
      "`updateOne()` returns an operation metadata object (`matchedCount`, `modifiedCount`), whereas `findOneAndUpdate()` atomically finds, updates, and returns the document itself. By default it returns the document *before* the update; passing `{ returnDocument: 'after' }` (or `{ new: true }` in Mongoose) returns the updated document.",
    code: `const updated = await db.collection("counters").findOneAndUpdate(
  { _id: "invoiceSeq" },
  { $inc: { seq: 1 } },
  { returnDocument: "after", upsert: true }
);`,
    language: "javascript",
    keyTakeaway: "`findOneAndUpdate()` returns the document atomically; set `returnDocument: 'after'` to receive the post-update state."
  },
  {
    id: "mern-basic-022",
    number: 22,
    topic: "MongoDB Fundamentals",
    question: "What does `db.collection.distinct()` return?",
    answer:
      "`distinct(field, filter)` returns an array of unique values for a specified field across all documents matching the optional filter. If the target field is an array, MongoDB treats each array element as a separate value when collecting unique entries.",
    code: `const categories = await db.collection("products").distinct("category", {
  inStock: true
});`,
    language: "javascript",
    keyTakeaway: "`distinct()` extracts deduplicated values for a single field, flattening array fields automatically."
  },
  {
    id: "mern-basic-023",
    number: 23,
    topic: "MongoDB Fundamentals",
    question: "How should you validate a user-supplied string before converting it to an `ObjectId` in Node.js?",
    answer:
      "Calling `new ObjectId(str)` on an invalid string throws a `BSONError`. Always check `ObjectId.isValid(str)` first—and ideally verify `new ObjectId(str).toString() === str` if you want strictly 24-character hex strings (since `ObjectId.isValid` also returns true for any 12-character string).",
    code: `import { ObjectId } from "mongodb";

function isValidHexObjectId(id) {
  return ObjectId.isValid(id) && new ObjectId(id).toString() === id;
}`,
    language: "javascript",
    keyTakeaway: "Validate with `ObjectId.isValid(id)` and verify round-trip `.toString() === id` before querying by `_id`."
  },
  {
    id: "mern-basic-024",
    number: 24,
    topic: "MongoDB Fundamentals",
    question: "What does 'schema-less' or 'schema-flexible' mean in MongoDB, and does MongoDB support schema validation?",
    answer:
      "MongoDB collections do not enforce a rigid table schema by default, allowing documents in the same collection to have different fields or evolve easily. However, MongoDB *does* support native JSON Schema validation (`$jsonSchema`) at the collection level, and MERN apps commonly enforce schemas via Mongoose.",
    keyTakeaway: "MongoDB is schema-flexible by default, not schema-incapable—both native `$jsonSchema` and Mongoose can enforce strict rules."
  },
  {
    id: "mern-basic-025",
    number: 25,
    topic: "MongoDB Fundamentals",
    question: "What is `bulkWrite()` used for in the MongoDB Node.js driver?",
    answer:
      "`bulkWrite()` executes a mixed batch of write operations (`insertOne`, `updateOne`, `updateMany`, `deleteOne`, `deleteMany`, `replaceOne`) in a single request to the database, dramatically reducing network overhead for synchronization or batch jobs.",
    code: `await db.collection("inventory").bulkWrite([
  { updateOne: { filter: { sku: "A1" }, update: { $inc: { stock: -1 } } } },
  { deleteOne: { filter: { sku: "OLD9" } } }
]);`,
    language: "javascript",
    keyTakeaway: "`bulkWrite()` batches heterogeneous inserts, updates, and deletes into a single round-trip."
  },
  {
    id: "mern-basic-026",
    number: 26,
    topic: "MongoDB Fundamentals",
    question: "What is MongoDB Atlas and what does MongoDB Compass provide during development?",
    answer:
      "MongoDB Atlas is MongoDB's managed cloud database service handling provisioning, replica sets, automated backups, and scaling. MongoDB Compass is the official desktop GUI for visually browsing collections, running queries/aggregations, inspecting indexes, and analyzing schemas.",
    keyTakeaway: "Atlas is the managed cloud DBaaS; Compass is the visual desktop client for inspecting data, queries, and indexes."
  },
  {
    id: "mern-basic-027",
    number: 27,
    topic: "Express Basics",
    question: "What is Express.js and why do developers use it over Node's built-in `http` module?",
    answer:
      "Express.js is a minimal, unopinionated web framework built on top of Node's `http` module. While raw `http` requires manual URL parsing, method branching, body stream assembly, and header management, Express provides clean routing, middleware pipelines, request/response helpers (`req.params`, `res.json()`), and static file serving out of the box.",
    code: `import express from "express";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(5000, () => console.log("Server listening on port 5000"));`,
    language: "javascript",
    keyTakeaway: "Express wraps Node's `http` module with structured routing, middleware composition, and convenient `req`/`res` helpers."
  },
  {
    id: "mern-basic-028",
    number: 28,
    topic: "Express Basics",
    question: "What is the difference between `req.params`, `req.query`, and `req.body` in Express?",
    answer:
      "`req.params` holds named route parameters extracted from the URL path (e.g., `/users/:id` -> `req.params.id`). `req.query` holds parsed URL query string key-value pairs (e.g., `?page=2&sort=asc`). `req.body` holds the parsed request payload (JSON or form data), populated by body-parsing middleware like `express.json()`.",
    code: `// GET /api/users/42?include=profile
app.get("/api/users/:id", (req, res) => {
  const { id } = req.params;       // "42"
  const { include } = req.query;   // "profile"
  res.json({ id, include });
});`,
    language: "javascript",
    keyTakeaway: "Path segments live in `req.params`, `?key=val` parameters live in `req.query`, and payload data lives in `req.body`."
  },
  {
    id: "mern-basic-029",
    number: 29,
    topic: "Express Basics",
    question: "Why is `req.body` `undefined` in Express if you forget `app.use(express.json())`?",
    answer:
      "HTTP request bodies arrive as raw byte streams. Express does not parse incoming bodies automatically to avoid unnecessary overhead on routes that don't need them. `express.json()` reads the stream when `Content-Type: application/json` is present, parses the JSON, and assigns the resulting object to `req.body`.",
    code: `app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true }));`,
    language: "javascript",
    keyTakeaway: "Without `express.json()` (or `express.urlencoded()`), incoming body streams are never parsed, leaving `req.body` undefined."
  },
  {
    id: "mern-basic-030",
    number: 30,
    topic: "Express Basics",
    question: "What is middleware in Express, and what happens if you forget to call `next()`?",
    answer:
      "Middleware functions have access to `(req, res, next)` and execute sequentially during the request-response cycle. A middleware can inspect/modify `req` and `res`, end the response, or pass control to the next handler via `next()`. If it neither sends a response nor calls `next()`, the client request hangs until it times out.",
    code: `function requestLogger(req, res, next) {
  console.log(\`\${req.method} \${req.originalUrl}\`);
  next(); // Must call next() or send a response
}

app.use(requestLogger);`,
    language: "javascript",
    keyTakeaway: "Every middleware must either terminate the request (`res.json()`, `res.end()`, etc.) or invoke `next()`, otherwise requests hang."
  },
  {
    id: "mern-basic-031",
    number: 31,
    topic: "Express Basics",
    question: "How do `res.json()`, `res.send()`, and `res.end()` differ in Express?",
    answer:
      "`res.json()` serializes any JS value (including `null` or primitives) using `JSON.stringify`, sets `Content-Type: application/json`, and ends the response. `res.send()` inspects the argument type (string -> `text/html`, Buffer -> `application/octet-stream`, object/array -> JSON) and sets `ETag` headers. `res.end()` is Node's low-level method that ends the response with no formatting or automatic `Content-Type`.",
    keyTakeaway: "Use `res.json()` for JSON APIs, `res.send()` for flexible content types, and `res.status(204).end()` for empty responses."
  },
  {
    id: "mern-basic-032",
    number: 32,
    topic: "Express Basics",
    question: "What are the most important HTTP status codes to return from an Express REST API?",
    answer:
      "Common status codes include `200 OK` (successful read/update), `201 Created` (resource created via POST), `204 No Content` (successful delete with no body), `400 Bad Request` (validation error), `401 Unauthorized` (missing/invalid auth), `403 Forbidden` (authenticated but lacking permission), `404 Not Found`, `409 Conflict` (duplicate email/slug), and `500 Internal Server Error`.",
    code: `app.post("/api/tasks", (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const created = { id: 1, title: req.body.title };
  return res.status(201).json(created);
});`,
    language: "javascript",
    keyTakeaway: "Return accurate 2xx/4xx/5xx codes (`201` on creation, `204` on empty delete, `400`/`401`/`403`/`404` on client errors)."
  },
  {
    id: "mern-basic-033",
    number: 33,
    topic: "Express Basics",
    question: "How does `express.Router()` help organize a growing Express backend?",
    answer:
      "`express.Router()` creates a modular, mountable route handler—often called a 'mini-app'. You define feature-specific routes and router-level middleware in separate files (e.g., `routes/users.js`) and mount them onto a base path in `app.js` with `app.use('/api/users', userRouter)`.",
    code: `// routes/users.js
import { Router } from "express";
const router = Router();

router.get("/", (req, res) => res.json([]));
router.get("/:id", (req, res) => res.json({ id: req.params.id }));

export default router;

// app.js -> app.use("/api/users", userRouter);`,
    language: "javascript",
    keyTakeaway: "`express.Router()` isolates feature routes and middleware into clean modules mounted under a shared prefix."
  },
  {
    id: "mern-basic-034",
    number: 34,
    topic: "Express Basics",
    question: "Why does route definition order matter in Express?",
    answer:
      "Express evaluates middleware and routes in the exact order they are registered. Placing a parameterized route like `GET /users/:id` above `GET /users/me` causes requests to `/users/me` to match `:id` with `id = 'me'`. Similarly, a 404 catch-all handler must be registered *after* all valid routes.",
    code: `// Specific static route MUST come before dynamic :id route
app.get("/api/users/me", getCurrentUser);
app.get("/api/users/:id", getUserById);

// 404 handler comes after all routes
app.use((req, res) => res.status(404).json({ error: "Route not found" }));`,
    language: "javascript",
    keyTakeaway: "Register specific routes before parameterized routes, and register 404 and error middleware last."
  },
  {
    id: "mern-basic-035",
    number: 35,
    topic: "Express Basics",
    question: "What is `express.static()` and what is a best practice when configuring it?",
    answer:
      "`express.static(rootDir)` is built-in middleware that serves static assets (HTML, CSS, images, React build files) directly from disk. A best practice is passing an absolute path via `path.join(__dirname, 'public')` (or `import.meta.dirname`) and optionally mounting it under a virtual prefix like `/static`.",
    code: `import path from "node:path";
app.use("/static", express.static(path.join(process.cwd(), "public")));`,
    language: "javascript",
    keyTakeaway: "Always pass an absolute path to `express.static()` so asset resolution does not break when launched from another working directory."
  },
  {
    id: "mern-basic-036",
    number: 36,
    topic: "Express Basics",
    question: "What is the difference between `app.use()` and `app.get()` when matching paths?",
    answer:
      "`app.use('/api', fn)` matches *all* HTTP methods and any path starting with `/api` (prefix match, e.g., `/api/users`). `app.get('/api', fn)` matches *only* `GET` requests whose path matches `/api` (exact path match, unless wildcards/params are used).",
    keyTakeaway: "`app.use()` matches path prefixes across all HTTP verbs; `app.get()` matches exact routes for HTTP GET only."
  },
  {
    id: "mern-basic-037",
    number: 37,
    topic: "Express Basics",
    question: "How do `PUT` and `PATCH` differ in REST APIs built with Express?",
    answer:
      "`PUT` represents a full replacement of a target resource (if optional fields are omitted, they may be reset or cleared) and is idempotent. `PATCH` represents a partial modification containing only the fields to update (e.g., changing just `email` or `status`).",
    keyTakeaway: "Use `PUT` to replace an entire resource representation and `PATCH` to apply partial field updates."
  },
  {
    id: "mern-basic-038",
    number: 38,
    topic: "Express Basics",
    question: "What does idempotency mean for HTTP methods like `GET`, `PUT`, `DELETE`, and `POST`?",
    answer:
      "An HTTP method is idempotent if making the exact same request multiple times produces the same server state as making it once. `GET`, `HEAD`, `PUT`, and `DELETE` are idempotent by specification, whereas `POST` is not—repeating a `POST /orders` request typically creates duplicate orders.",
    keyTakeaway: "`GET`, `PUT`, and `DELETE` are idempotent; `POST` is non-idempotent because repeated calls create new resources or side effects."
  },
  {
    id: "mern-basic-039",
    number: 39,
    topic: "Express Basics",
    question: "What is CORS and why do React frontends hit CORS errors when calling an Express API locally?",
    answer:
      "Cross-Origin Resource Sharing (CORS) is a browser security mechanism enforcing the Same-Origin Policy. When a React app on `http://localhost:5173` calls an Express API on `http://localhost:5000`, the ports differ, making it cross-origin. Without `Access-Control-Allow-Origin` headers from Express (via the `cors` middleware), the browser blocks JavaScript from reading the response.",
    code: `import cors from "cors";

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));`,
    language: "javascript",
    keyTakeaway: "CORS is enforced by browsers, not Express/Node; configure the `cors` middleware on Express with explicit allowed origins."
  },
  {
    id: "mern-basic-040",
    number: 40,
    topic: "Express Basics",
    question: "How do you read request headers and set custom response headers in Express?",
    answer:
      "Read headers case-insensitively with `req.get('Authorization')` (or `req.headers.authorization`, which is always lowercased by Node). Set response headers with `res.set('X-Request-Id', id)` or `res.setHeader(...)` before sending the response body.",
    code: `app.get("/api/profile", (req, res) => {
  const auth = req.get("Authorization");
  res.set("X-API-Version", "1.0");
  res.json({ hasAuth: Boolean(auth) });
});`,
    language: "javascript",
    keyTakeaway: "Use `req.get()` for case-insensitive header reads and `res.set()` to attach custom response headers before sending."
  },
  {
    id: "mern-basic-041",
    number: 41,
    topic: "Express Basics",
    question: "How does Express identify an error-handling middleware function?",
    answer:
      "Express recognizes an error-handling middleware strictly by its 4-parameter function signature: `(err, req, res, next)`. Even if `next` is unused inside the body, all four parameters must be declared or Express treats it as normal 3-parameter middleware.",
    code: `app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    error: err.message || "Internal Server Error"
  });
});`,
    language: "javascript",
    keyTakeaway: "Error middleware MUST declare all 4 parameters `(err, req, res, next)` and be mounted after all routes."
  },
  {
    id: "mern-basic-042",
    number: 42,
    topic: "Express Basics",
    question: "What happens when you send two responses for the same request in Express (e.g., forgetting `return` before `res.json()`)?",
    answer:
      "Calling `res.json()` does not exit the JavaScript function. If execution continues and hits another `res.json()` or `res.send()`, Node throws `Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client`. Always `return res.status(...).json(...)` on early exits.",
    code: `app.get("/api/items/:id", (req, res) => {
  const item = findItem(req.params.id);
  if (!item) {
    return res.status(404).json({ error: "Not found" }); // return prevents fallthrough!
  }
  return res.json(item);
});`,
    language: "javascript",
    keyTakeaway: "Always `return` when sending an early response to avoid `ERR_HTTP_HEADERS_SENT`."
  },
  {
    id: "mern-basic-043",
    number: 43,
    topic: "Express Basics",
    question: "How do `res.redirect()` and `res.sendFile()` work in Express?",
    answer:
      "`res.redirect([status,] url)` sends a redirect status (default `302 Found`) and sets the `Location` header. `res.sendFile(absolutePath)` streams a file from disk with inferred MIME headers, commonly used in MERN production deployments to serve React's `index.html` for client-side routes.",
    code: `import path from "node:path";

app.get("*", (req, res) => {
  res.sendFile(path.resolve("client/dist/index.html"));
});`,
    language: "javascript",
    keyTakeaway: "`res.redirect()` issues 3xx redirects; `res.sendFile()` requires an absolute path and commonly serves SPA `index.html` fallbacks."
  },
  {
    id: "mern-basic-044",
    number: 44,
    topic: "Express Basics",
    question: "How do you chain multiple handlers for a single route in Express, and what is `app.route()`?",
    answer:
      "You can pass multiple middleware functions to a route method (`app.post('/posts', authMiddleware, validatePost, createPost)`). Alternatively, `app.route('/posts')` lets you chain `.get()`, `.post()`, etc. on the same path without repeating the path string.",
    code: `app.route("/api/books")
  .get(listBooks)
  .post(requireAuth, createBook);`,
    language: "javascript",
    keyTakeaway: "Pass route-specific middleware before the controller, or group HTTP verbs on one path using `app.route()`."
  },
  {
    id: "mern-basic-045",
    number: 45,
    topic: "Express Basics",
    question: "Why do `async` route handlers in Express 4 require `try/catch` (or a wrapper), and how does Express 5 change this?",
    answer:
      "In Express 4, rejected promises returned by `async` route handlers are NOT automatically caught, causing unhandled promise rejections and hanging requests unless wrapped in `try/catch` calling `next(err)`. Express 5 natively catches rejected promises from async handlers and forwards them to error middleware.",
    code: `// Safe in Express 4 and 5
app.get("/api/users", async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
});`,
    language: "javascript",
    keyTakeaway: "In Express 4, always forward async errors via `try/catch` -> `next(err)`; Express 5 handles rejected async routes automatically."
  },
  {
    id: "mern-basic-046",
    number: 46,
    topic: "Express Basics",
    question: "What does `app.set('trust proxy', 1)` do in Express?",
    answer:
      "When Express runs behind a reverse proxy (like Nginx, Render, or Cloudflare), `req.ip` and `req.protocol` reflect the proxy instead of the client. Enabling `trust proxy` tells Express to trust `X-Forwarded-For` and `X-Forwarded-Proto` headers so `req.ip` and secure cookies work accurately.",
    keyTakeaway: "Enable `trust proxy` when deploying behind reverse proxies so `req.ip` and `req.secure` reflect the actual client."
  },
  {
    id: "mern-basic-047",
    number: 47,
    topic: "Express Basics",
    question: "How do `req.url` and `req.originalUrl` differ inside a mounted `express.Router()`?",
    answer:
      "Inside a router mounted at `/api/users`, a request to `/api/users/42?tab=posts` has `req.url` stripped to `/42?tab=posts` relative to the mount point, whereas `req.originalUrl` preserves the full `/api/users/42?tab=posts` path. Logging middleware should usually log `req.originalUrl`.",
    keyTakeaway: "`req.url` is relative to the current router mount path; `req.originalUrl` retains the complete incoming URL."
  },
  {
    id: "mern-basic-048",
    number: 48,
    topic: "Express Basics",
    question: "How do you pass data from an authentication middleware to a downstream route handler in Express?",
    answer:
      "Attach the data as a property on `req` (commonly `req.user` or `req.auth`) before calling `next()`. Because the same `req` object flows through the entire middleware pipeline for that request, downstream handlers can read `req.user` without re-querying or re-verifying.",
    code: `function attachUser(req, res, next) {
  req.user = { id: "u_123", role: "admin" };
  next();
}

app.get("/api/me", attachUser, (req, res) => {
  res.json(req.user);
});`,
    language: "javascript",
    keyTakeaway: "Store per-request state (like decoded user identity) on `req` rather than module-level variables to stay request-isolated."
  },
  {
    id: "mern-basic-049",
    number: 49,
    topic: "Express Basics",
    question: "What is `app.all()` in Express and when is it useful?",
    answer:
      "`app.all(path, handler)` matches *all* HTTP methods (GET, POST, PUT, DELETE, etc.) on an exact route pattern (unlike `app.use()` which matches path prefixes). It is useful for applying shared checks—like auth or `405 Method Not Allowed`—to a specific endpoint.",
    keyTakeaway: "`app.all()` matches every HTTP verb on a specific route path, whereas `app.use()` matches path prefixes."
  },
  {
    id: "mern-basic-050",
    number: 50,
    topic: "Express Basics",
    question: "Why should you separate `app` creation from `app.listen()` in an Express codebase?",
    answer:
      "Exporting the configured `app` from `app.js` and calling `app.listen()` inside `server.js` lets integration tests (e.g., Supertest) import `app` directly without binding a TCP port or running duplicate listeners.",
    code: `// app.js
import express from "express";
const app = express();
app.get("/health", (req, res) => res.json({ ok: true }));
export default app;

// server.js
import app from "./app.js";
app.listen(process.env.PORT || 5000);`,
    language: "javascript",
    keyTakeaway: "Separating `app.js` from `server.js` makes Express routes directly testable with Supertest without port conflicts."
  },
  {
    id: "mern-basic-051",
    number: 51,
    topic: "Express Basics",
    question: "What does `res.locals` do in Express?",
    answer:
      "`res.locals` is an object scoped strictly to the lifetime of a single HTTP request/response cycle. Middleware can attach request-specific metadata (like a request ID or current user) to `res.locals`, making it accessible to subsequent handlers and template engines without polluting `req`.",
    keyTakeaway: "`res.locals` stores request-scoped response data that is automatically discarded once the response finishes."
  },
  {
    id: "mern-basic-052",
    number: 52,
    topic: "Express Basics",
    question: "What is the purpose of a `/health` (or `/healthz`) endpoint in an Express API?",
    answer:
      "A `/health` endpoint returns a fast `200 OK` (and optionally checks database connectivity) so load balancers, container orchestrators (Docker/Kubernetes), and uptime monitors can verify that the Express process is alive and ready to serve traffic.",
    keyTakeaway: "Health endpoints give orchestrators and monitors a lightweight probe to verify process and dependency readiness."
  },
  {
    id: "mern-basic-053",
    number: 53,
    topic: "React Fundamentals",
    question: "What is React and how does the Virtual DOM work conceptually?",
    answer:
      "React is a declarative UI library for building component-based user interfaces. Instead of mutating browser DOM nodes imperatively, components return lightweight JavaScript descriptions (React elements) forming a Virtual DOM tree. When state changes, React creates a new tree, diffs it against the previous one (reconciliation), and batches only the minimal real DOM updates.",
    keyTakeaway: "React uses a Virtual DOM diffing step to compute minimal DOM mutations from declarative state-driven renders."
  },
  {
    id: "mern-basic-054",
    number: 54,
    topic: "React Fundamentals",
    question: "What is JSX and what are its core syntax rules?",
    answer:
      "JSX (JavaScript XML) is a syntax extension that transpiles into `React.createElement` / `jsx()` function calls. Key rules: every component must return a single root element (or Fragment `<>...</>`), all tags must be closed, camelCase attributes replace HTML keywords (`className`, `htmlFor`, `onClick`), and curly braces `{}` embed JavaScript expressions.",
    code: `function ProfileBadge({ name, isOnline }) {
  return (
    <>
      <label htmlFor="user-input" className="badge-label">
        {name.toUpperCase()}
      </label>
      <span>{isOnline ? "Online" : "Offline"}</span>
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "JSX compiles to JS function calls and requires a single root, closed tags, `className`/`htmlFor`, and expressions inside `{}`."
  },
  {
    id: "mern-basic-055",
    number: 55,
    topic: "React Fundamentals",
    question: "Why can you use ternary operators inside JSX `{}` but not `if/else` statements?",
    answer:
      "Curly braces inside JSX only accept JavaScript *expressions* (constructs that evaluate to a value, like ternaries, `&&`, or `.map()`), because JSX compiles to function arguments. `if/else` and `for` loops are *statements* that do not evaluate to values, so they must run outside the JSX return expression.",
    keyTakeaway: "JSX `{}` embeds expressions that produce values; use `if/else` before `return` or ternary/`&&` inline."
  },
  {
    id: "mern-basic-056",
    number: 56,
    topic: "React Fundamentals",
    question: "Why must React component names start with an uppercase letter?",
    answer:
      "During JSX transpilation, lowercase tags like `<button />` compile to string element types (`jsx('button', ...)`) representing built-in HTML/SVG elements, whereas PascalCase tags like `<Button />` compile to component function/variable references (`jsx(Button, ...)`). Naming a component lowercase causes React to treat it as an unknown DOM tag.",
    keyTakeaway: "PascalCase tells JSX to reference a component function instead of emitting a literal HTML tag string."
  },
  {
    id: "mern-basic-057",
    number: 57,
    topic: "React Fundamentals",
    question: "How do props and state differ in React?",
    answer:
      "Props (properties) are read-only inputs passed from a parent component to a child, following one-way data flow; a child must never mutate its props. State is internal, mutable data owned and managed by a component (via `useState`/`useReducer`) that triggers a re-render when updated via its setter.",
    keyTakeaway: "Props are external and immutable to the receiver; state is internal, owned by the component, and triggers re-renders on update."
  },
  {
    id: "mern-basic-058",
    number: 58,
    topic: "React Fundamentals",
    question: "What is the `children` prop and how does it enable component composition?",
    answer:
      "Anything placed between a component's opening and closing JSX tags is passed automatically as `props.children`. This allows wrapper components like `Card`, `Modal`, or `Layout` to render arbitrary nested UI without knowing their exact contents ahead of time.",
    code: `function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="card-body">{children}</div>
    </section>
  );
}

// Usage: <Card title="Profile"><p>MERN Developer</p></Card>`,
    language: "jsx",
    keyTakeaway: "`children` lets container components compose arbitrary nested JSX cleanly without prop bloat."
  },
  {
    id: "mern-basic-059",
    number: 59,
    topic: "React Fundamentals",
    question: "When should you pass a callback function to a `useState` setter (`setCount(prev => prev + 1)`)?",
    answer:
      "State updates are asynchronous and batched. If you call `setCount(count + 1)` multiple times in the same event handler, each call reads the same stale `count` snapshot from that render. Passing an updater function `prev => prev + 1` guarantees React queues each update against the latest pending state.",
    code: `function Counter() {
  const [count, setCount] = useState(0);

  const incrementThree = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return <button onClick={incrementThree}>{count}</button>;
}`,
    language: "jsx",
    keyTakeaway: "Use the functional updater `setState(prev => ...)` whenever the next state depends on the previous state."
  },
  {
    id: "mern-basic-060",
    number: 60,
    topic: "React Fundamentals",
    question: "Why does mutating an array or object in React state (e.g., `items.push(x); setItems(items)`) fail to re-render?",
    answer:
      "React uses `Object.is()` reference comparison to check if state changed. Mutating an array or object in place preserves the exact same memory reference, so React assumes nothing changed and bails out of re-rendering. Always create a new copy using spread syntax, `.map()`, or `.filter()`.",
    code: `// Wrong: items.push(newItem); setItems(items);
// Correct: return a new array reference
setItems((prev) => [...prev, newItem]);
setItems((prev) => prev.filter((item) => item.id !== targetId));`,
    language: "jsx",
    keyTakeaway: "Treat React state as immutable—produce a new array or object reference so `Object.is()` detects the update."
  },
  {
    id: "mern-basic-061",
    number: 61,
    topic: "React Fundamentals",
    question: "What is automatic batching in React 18+?",
    answer:
      "Batching means React groups multiple `setState` calls into a single re-render for performance. Since React 18 (`createRoot`), automatic batching applies everywhere—not only inside React event handlers, but also inside `setTimeout`, Promises, `fetch` callbacks, and native event listeners.",
    keyTakeaway: "React 18+ batches multiple state updates across async boundaries, promises, and timers into one re-render."
  },
  {
    id: "mern-basic-062",
    number: 62,
    topic: "React Fundamentals",
    question: "What common bug happens when using `&&` for conditional rendering in React (`{items.length && <List />}`)?",
    answer:
      "In JavaScript, `0 && <List />` evaluates to `0`, and React renders the number `0` as visible text in the UI (unlike `false`, `null`, or `undefined`, which React omits). Always convert the left side to a boolean (`items.length > 0 && <List />`) or use a ternary.",
    code: `{/* Buggy when items is empty: renders "0" */}
{/* {items.length && <List items={items} />} */}

{/* Safe: left side evaluates to boolean false */}
{items.length > 0 && <List items={items} />}`,
    language: "jsx",
    keyTakeaway: "Never put a raw number on the left of `&&` in JSX; coerce to boolean (`count > 0`) to avoid rendering `0`."
  },
  {
    id: "mern-basic-063",
    number: 63,
    topic: "React Fundamentals",
    question: "Why does React require a unique `key` prop when rendering lists, and why is array index a poor key for dynamic lists?",
    answer:
      "Keys give each list element a stable identity across renders so React's reconciler knows which items were added, removed, or reordered. If you use the array index on a list that reorders, inserts, or deletes items, indices shift—causing React to mismatch component state (like input values or checkboxes) with the wrong data item.",
    code: `<ul>
  {todos.map((todo) => (
    <li key={todo._id}>{todo.title}</li>
  ))}
</ul>`,
    language: "jsx",
    keyTakeaway: "Use stable, unique IDs (like `_id`) for `key`; avoid array indices whenever items can be inserted, deleted, or reordered."
  },
  {
    id: "mern-basic-064",
    number: 64,
    topic: "React Fundamentals",
    question: "What is the difference between a controlled component and an uncontrolled component in React forms?",
    answer:
      "In a controlled component, React state is the single source of truth: the input's `value` (or `checked`) is bound to state and updated via `onChange`. In an uncontrolled component, the DOM itself holds the input value, accessed on demand via a `ref` (e.g., `inputRef.current.value`) or `FormData` on submit.",
    code: `function ControlledEmail() {
  const [email, setEmail] = useState("");
  return (
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />
  );
}`,
    language: "jsx",
    keyTakeaway: "Controlled inputs drive `value` from React state via `onChange`; uncontrolled inputs read DOM state via refs or `FormData`."
  },
  {
    id: "mern-basic-065",
    number: 65,
    topic: "React Fundamentals",
    question: "How can you handle multiple inputs in a React form using a single `onChange` handler?",
    answer:
      "Give each input a `name` attribute matching a key in your form state object, and use computed property syntax `[e.target.name]: e.target.value` (or `e.target.checked` for checkboxes) inside one shared change handler.",
    code: `function RegisterForm() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "Match input `name` attributes to state keys and update dynamically with computed property `[name]: value`."
  },
  {
    id: "mern-basic-066",
    number: 66,
    topic: "React Fundamentals",
    question: "Why do we call `e.preventDefault()` inside a React form's `onSubmit` handler?",
    answer:
      "By default, submitting an HTML `<form>` triggers a full browser page reload (or appends query params on GET) and resets JavaScript memory. Calling `e.preventDefault()` stops the browser's default navigation so React can validate inputs and send an asynchronous `fetch`/`axios` request to the Express backend.",
    keyTakeaway: "`e.preventDefault()` stops full-page form reloads so React can handle submissions asynchronously via JavaScript."
  },
  {
    id: "mern-basic-067",
    number: 67,
    topic: "React Fundamentals",
    question: "What are SyntheticEvents in React?",
    answer:
      "React wraps native browser DOM events in a cross-browser `SyntheticEvent` object that provides a consistent API (`e.preventDefault()`, `e.stopPropagation()`, `e.target`, `e.currentTarget`) across browsers and integrates with React's root-level event delegation system.",
    keyTakeaway: "`SyntheticEvent` normalizes browser event differences and delegates events cleanly at the React root."
  },
  {
    id: "mern-basic-068",
    number: 68,
    topic: "React Fundamentals",
    question: "How does the `useEffect` dependency array control when an effect runs?",
    answer:
      "`useEffect(fn, deps)` runs after commit when dependencies change: passing `[]` runs the effect once on mount (and cleanup on unmount); passing `[userId]` runs on mount and whenever `userId` changes; omitting the dependency array altogether runs the effect after *every* render.",
    code: `useEffect(() => {
  document.title = \`Profile: \${username}\`;
}, [username]); // Re-runs only when username changes`,
    language: "jsx",
    keyTakeaway: "`[]` runs on mount only, `[dep]` runs when `dep` changes, and omitting the array runs after every single render."
  },
  {
    id: "mern-basic-069",
    number: 69,
    topic: "React Fundamentals",
    question: "Why is returning a cleanup function from `useEffect` important when fetching data or setting timers?",
    answer:
      "React runs the returned cleanup function before re-running the effect for new dependencies and when the component unmounts. Clearing `setInterval`/`setTimeout`, removing window event listeners, or calling `controller.abort()` on `AbortController` prevents memory leaks and stale async responses overwriting newer state.",
    code: `useEffect(() => {
  const controller = new AbortController();

  fetch(\`/api/users/\${userId}\`, { signal: controller.signal })
    .then((res) => res.json())
    .then(setUser)
    .catch((err) => {
      if (err.name !== "AbortError") console.error(err);
    });

  return () => controller.abort();
}, [userId]);`,
    language: "jsx",
    keyTakeaway: "Use `useEffect` cleanup (such as `AbortController.abort()` or `clearInterval`) to prevent race conditions and memory leaks."
  },
  {
    id: "mern-basic-070",
    number: 70,
    topic: "React Fundamentals",
    question: "Why does `useEffect` run twice on mount in development when `<React.StrictMode>` is enabled?",
    answer:
      "In development only, React StrictMode intentionally mounts, runs cleanup, and remounts components (and double-invokes render/state updaters) to expose missing effect cleanups or impure rendering bugs. It does *not* run twice in production builds.",
    keyTakeaway: "StrictMode double-invokes effects in development to verify cleanup logic works properly; production renders once."
  },
  {
    id: "mern-basic-071",
    number: 71,
    topic: "React Fundamentals",
    question: "What does 'lifting state up' mean in React?",
    answer:
      "When two sibling components need to stay synchronized on the same data, move that state out of both siblings into their closest common parent component, then pass the state value down as props and pass state-updating callbacks down so children can request changes.",
    code: `function FilterableProducts() {
  const [query, setQuery] = useState("");
  return (
    <>
      <SearchBar query={query} onQueryChange={setQuery} />
      <ProductList query={query} />
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "Lift shared state to the closest common parent and pass data + setter callbacks down via props."
  },
  {
    id: "mern-basic-072",
    number: 72,
    topic: "React Fundamentals",
    question: "What is prop drilling and when does it become a problem?",
    answer:
      "Prop drilling happens when you pass props through multiple intermediate components that don't use them, solely to reach a deeply nested child. A couple levels are fine and explicit, but deep drilling clutters component APIs and couples unrelated layers—at which point component composition (`children`) or React Context (`useContext`) is cleaner.",
    keyTakeaway: "Prop drilling threads data through unused intermediate components; solve deep chains with `children` composition or Context."
  },
  {
    id: "mern-basic-073",
    number: 73,
    topic: "React Fundamentals",
    question: "What is a React Fragment (`<>...</>` vs `<React.Fragment>`) and when do you need the explicit syntax?",
    answer:
      "Fragments group multiple sibling JSX elements without adding an extra wrapper node (like a `<div>`) to the DOM, keeping HTML semantic and CSS Grid/Flexbox layouts intact. The shorthand `<>...</>` works in most places, while `<React.Fragment key={id}>` is required whenever you need to pass a `key` inside `.map()`.",
    keyTakeaway: "Fragments avoid extra DOM wrappers; use `<Fragment key={...}>` instead of `<>` when rendering keyed lists."
  },
  {
    id: "mern-basic-074",
    number: 74,
    topic: "React Fundamentals",
    question: "How do inline styles work in JSX compared to HTML?",
    answer:
      "In JSX, the `style` prop accepts a JavaScript object (not a string) with camelCased CSS property names (`backgroundColor`, `fontSize`) and string or numeric pixel values (`padding: 12` becomes `12px`). For complex styling, CSS classes, CSS Modules, or Tailwind CSS are preferred because inline styles cannot use pseudo-classes (`:hover`) or media queries.",
    keyTakeaway: "JSX `style` takes a camelCased JS object (`style={{ marginTop: 8 }}`), lacking `:hover` and media-query support."
  },
  {
    id: "mern-basic-075",
    number: 75,
    topic: "React Fundamentals",
    question: "How should you provide default prop values in modern React functional components?",
    answer:
      "Use standard ES6 destructuring default parameter values right in the function signature (e.g., `function Button({ variant = 'primary', disabled = false })`). React 19 deprecated `defaultProps` on function components in favor of native JS default parameters.",
    keyTakeaway: "Use ES6 default parameter destructuring for default props rather than legacy `Component.defaultProps`."
  },
  {
    id: "mern-basic-076",
    number: 76,
    topic: "React Fundamentals",
    question: "What causes an infinite re-render loop in React with `useEffect` or `useState`?",
    answer:
      "Calling `setState` directly during render (outside event handlers/effects) or updating a state variable inside a `useEffect` that depends on that same variable (or omits its dependency array entirely) triggers render -> effect -> setState -> render endlessly.",
    code: `// Infinite loop bug:
// useEffect(() => { setCount(count + 1); }, [count]);

// Safe: only update when external prop changes, or use interval + functional update`,
    language: "jsx",
    keyTakeaway: "Never call `setState` unconditionally in the render body or inside an effect whose dependency is unconditionally mutated by it."
  },
  {
    id: "mern-basic-077",
    number: 77,
    topic: "React Fundamentals",
    question: "What is derived state, and why shouldn't you duplicate props or state into another `useState`?",
    answer:
      "Derived state is any value that can be computed directly from existing state or props during render (e.g., `const fullName = first + ' ' + last`, or `const total = cart.reduce(...)`). Storing derived values in extra `useState` + `useEffect` adds unnecessary re-renders and risks data getting out of sync.",
    code: `function CartSummary({ items }) {
  // Compute directly during render instead of syncing a separate useState
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return <p>Total: ₹{total}</p>;
}`,
    language: "jsx",
    keyTakeaway: "Compute values derivable from existing props/state directly during render instead of duplicating them in `useState`."
  },
  {
    id: "mern-basic-078",
    number: 78,
    topic: "React Fundamentals",
    question: "What pattern should you use when fetching data from an Express API in a React component?",
    answer:
      "Track three states—`data`, `isLoading`, and `error`—inside `useEffect` with an `AbortController` cleanup. Note that `fetch()` only rejects on network failures, NOT on HTTP `404` or `500` responses, so you must explicitly check `if (!res.ok) throw new Error(...)`.",
    code: `useEffect(() => {
  const controller = new AbortController();
  setLoading(true);
  fetch("/api/posts", { signal: controller.signal })
    .then((res) => {
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      return res.json();
    })
    .then((json) => { setPosts(json); setError(null); })
    .catch((err) => { if (err.name !== "AbortError") setError(err.message); })
    .finally(() => setLoading(false));
  return () => controller.abort();
}, []);`,
    language: "jsx",
    keyTakeaway: "Always check `res.ok` with `fetch()` (since HTTP 4xx/5xx don't reject) and manage loading, error, and abort cleanup."
  },
  {
    id: "mern-basic-079",
    number: 79,
    topic: "React Fundamentals",
    question: "Why can't you pass `async` directly to the `useEffect` callback function (`useEffect(async () => ...)` )?",
    answer:
      "An `async` function always returns a Promise, whereas `useEffect` expects its callback to return either `undefined` or a synchronous cleanup function. Instead, define an inner `async function load() { ... }` inside `useEffect` and invoke it immediately.",
    code: `useEffect(() => {
  async function loadUsers() {
    const res = await fetch("/api/users");
    setUsers(await res.json());
  }
  loadUsers();
}, []);`,
    language: "jsx",
    keyTakeaway: "`useEffect` must return `undefined` or a cleanup function, never a Promise; define and call an inner `async` function instead."
  },
  {
    id: "mern-basic-080",
    number: 80,
    topic: "Node.js & REST Fundamentals",
    question: "What is Node.js, and how does it execute JavaScript outside the browser?",
    answer:
      "Node.js is an open-source, cross-platform JavaScript runtime built on Chrome's V8 JavaScript engine and the `libuv` C library. V8 compiles JS into machine code, while `libuv` provides the single-threaded event loop and asynchronous non-blocking I/O (file system, networking, DNS) backed by OS primitives and a small thread pool.",
    keyTakeaway: "Node.js pairs the V8 JS engine with `libuv`'s event loop for non-blocking, event-driven server I/O."
  },
  {
    id: "mern-basic-081",
    number: 81,
    topic: "Node.js & REST Fundamentals",
    question: "How do CommonJS (`require`) and ES Modules (`import`) differ in Node.js?",
    answer:
      "CommonJS (`require()` / `module.exports`) loads modules synchronously at runtime and is Node's historic default. ES Modules (`import` / `export`) are the standard JS module format, parsed statically (enabling tree-shaking and top-level `await`), and enabled via `'type': 'module'` in `package.json` or `.mjs` file extensions.",
    code: `// package.json
{
  "name": "mern-api",
  "type": "module"
}

// server.js (ESM)
import express from "express";
export const PORT = 5000;`,
    language: "json",
    keyTakeaway: "CommonJS loads dynamically with `require()`; ESM uses static `import`/`export` enabled via `\"type\": \"module\"` or `.mjs`."
  },
  {
    id: "mern-basic-082",
    number: 82,
    topic: "Node.js & REST Fundamentals",
    question: "What is the difference between `exports` and `module.exports` in CommonJS?",
    answer:
      "`exports` starts as a shorthand reference pointing to `module.exports`. Attaching properties like `exports.foo = ...` works, but *reassigning* `exports = fn` breaks the reference—Node always returns `module.exports` to callers. Always assign `module.exports = ...` when exporting a single function, class, or object.",
    code: `// Wrong: reassigning exports breaks the export
// exports = function greet() {};

// Correct:
module.exports = function greet() {
  return "Hello";
};`,
    language: "javascript",
    keyTakeaway: "Node returns `module.exports`, never a reassigned `exports` variable; reassign `module.exports` directly."
  },
  {
    id: "mern-basic-083",
    number: 83,
    topic: "Node.js & REST Fundamentals",
    question: "What is the difference between `dependencies` and `devDependencies` in `package.json`?",
    answer:
      "`dependencies` are packages required for the application to run in production (e.g., `express`, `mongoose`, `react`). `devDependencies` are tools needed only during local development, testing, or building (e.g., `eslint`, `vitest`, `nodemon`, `vite`), which `npm install --omit=dev` skips in production.",
    keyTakeaway: "Runtime libraries belong in `dependencies`; test runners, linters, and build tools belong in `devDependencies`."
  },
  {
    id: "mern-basic-084",
    number: 84,
    topic: "Node.js & REST Fundamentals",
    question: "What do `^` (caret) and `~` (tilde) mean in `package.json` semantic versioning, and why does `package-lock.json` exist?",
    answer:
      "In SemVer (`MAJOR.MINOR.PATCH`), `^1.4.2` allows compatible minor and patch updates (`>=1.4.2 <2.0.0`), while `~1.4.2` allows only patch updates (`>=1.4.2 <1.5.0`). `package-lock.json` records the exact resolved dependency tree and integrity hashes so every developer and CI server installs identical versions.",
    keyTakeaway: "`^` allows minor+patch bumps, `~` allows patch-only bumps, and `package-lock.json` guarantees deterministic installs."
  },
  {
    id: "mern-basic-085",
    number: 85,
    topic: "Node.js & REST Fundamentals",
    question: "When should you use `npm ci` instead of `npm install`?",
    answer:
      "`npm install` may resolve newer versions within `package.json` ranges and rewrite `package-lock.json`. `npm ci` (Clean Install) deletes `node_modules` and installs strictly from `package-lock.json`, failing immediately if `package.json` and the lockfile are out of sync—making it ideal for CI/CD pipelines and Docker builds.",
    keyTakeaway: "Use `npm ci` in CI/CD and Docker builds for fast, strictly reproducible installs locked to `package-lock.json`."
  },
  {
    id: "mern-basic-086",
    number: 86,
    topic: "Node.js & REST Fundamentals",
    question: "How do environment variables work in Node.js, and how do you load `.env` files securely?",
    answer:
      "`process.env` exposes OS environment variables as string key-value pairs. In development, `.env` files hold secrets like `MONGO_URI` and `JWT_SECRET` (loaded via `dotenv` or Node 20.6+'s native `node --env-file=.env server.js`). Always add `.env` to `.gitignore` and commit a `.env.example` template instead.",
    code: `// Node 20.6+ native .env loading:
// node --env-file=.env server.js
const port = process.env.PORT || 5000;
const dbUri = process.env.MONGODB_URI;`,
    language: "javascript",
    keyTakeaway: "Keep secrets in `process.env` via `.env` (gitignored), never hardcoded in source files."
  },
  {
    id: "mern-basic-087",
    number: 87,
    topic: "Node.js & REST Fundamentals",
    question: "Why are `__dirname` and `__filename` unavailable by default in Node ES Modules, and what replaces them?",
    answer:
      "`__dirname` and `__filename` are injected by CommonJS's module wrapper function and do not exist in standard ES Modules. In Node ESM, derive them from `import.meta.url` using `fileURLToPath`, or use `import.meta.dirname` and `import.meta.filename` introduced in Node 20.11+.",
    code: `import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);`,
    language: "javascript",
    keyTakeaway: "In Node ESM, replace CJS `__dirname` with `import.meta.dirname` (Node 20.11+) or `path.dirname(fileURLToPath(import.meta.url))`."
  },
  {
    id: "mern-basic-088",
    number: 88,
    topic: "Node.js & REST Fundamentals",
    question: "What is the difference between `path.join()` and `path.resolve()` in Node.js?",
    answer:
      "`path.join()` concatenates path segments using the OS separator (`/` or `\\`) and normalizes `..`, producing a relative path unless the first segment starts with `/`. `path.resolve()` processes segments right-to-left until it constructs an absolute path—using `process.cwd()` if no root segment is reached, and treating any leading `/` segment as a root reset.",
    code: `import path from "node:path";

path.join("/app", "public", "img.png");    // "/app/public/img.png"
path.join("src", "data");                  // "src/data"
path.resolve("src", "data");               // "/workspace/src/data"
path.resolve("/app", "/etc/hosts");        // "/etc/hosts" (leading / resets!)`,
    language: "javascript",
    keyTakeaway: "`path.join()` simply joins and normalizes segments; `path.resolve()` always resolves to an absolute path."
  },
  {
    id: "mern-basic-089",
    number: 89,
    topic: "Node.js & REST Fundamentals",
    question: "Why should you prefer `fs/promises` over `fs.readFileSync()` inside Express route handlers?",
    answer:
      "Synchronous methods like `fs.readFileSync()` block Node's single-threaded event loop until disk I/O finishes, freezing all other incoming HTTP requests. Always use async `fs/promises` (`await fs.readFile(...)`) inside request handlers, reserving `*Sync` methods only for startup scripts or CLI tools.",
    code: `import fs from "node:fs/promises";

const raw = await fs.readFile("./config.json", "utf8");
const config = JSON.parse(raw);`,
    language: "javascript",
    keyTakeaway: "Never call blocking `*Sync` file methods inside Express routes; use `fs/promises` to keep the event loop responsive."
  },
  {
    id: "mern-basic-090",
    number: 90,
    topic: "Node.js & REST Fundamentals",
    question: "How does Node's built-in `http.createServer()` work under the hood of Express?",
    answer:
      "`http.createServer((req, res) => ...)` creates an HTTP server emitting a `'request'` event for every incoming connection, passing `IncomingMessage` (`req`, a Readable stream) and `ServerResponse` (`res`, a Writable stream). In fact, an Express `app` is itself a request-listener function that can be passed directly to `http.createServer(app)`.",
    code: `import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Raw Node HTTP" }));
});

server.listen(5000);`,
    language: "javascript",
    keyTakeaway: "Express apps are `(req, res)` request listeners layered atop Node's `http.createServer` stream primitives."
  },
  {
    id: "mern-basic-091",
    number: 91,
    topic: "Node.js & REST Fundamentals",
    question: "What are `process.argv` and `process.exit()` used for in Node.js?",
    answer:
      "`process.argv` is an array of CLI arguments passed to the Node process (`[nodeBinaryPath, scriptPath, ...userArgs]`). `process.exit(code)` terminates the process immediately (`0` for success, non-zero like `1` for failure), useful in seed scripts or fatal startup failures like missing required env vars.",
    keyTakeaway: "`process.argv.slice(2)` reads CLI arguments; `process.exit(1)` signals fatal failure to shells and container runners."
  },
  {
    id: "mern-basic-092",
    number: 92,
    topic: "Node.js & REST Fundamentals",
    question: "How does `globalThis` in Node.js compare to `window` in the browser?",
    answer:
      "Browsers expose `window` (and DOM APIs like `document`), which do not exist in Node.js. Node historically used `global`, while modern JavaScript standardized `globalThis` so isomorphic code can reference the global object safely in both Node and browsers.",
    keyTakeaway: "Use `globalThis` for cross-environment code; browser globals like `window` and `document` do not exist in Node."
  },
  {
    id: "mern-basic-093",
    number: 93,
    topic: "Node.js & REST Fundamentals",
    question: "What does 'non-blocking I/O' mean in Node.js, and what happens if you run heavy CPU loops in an Express route?",
    answer:
      "Non-blocking I/O means Node initiates network/database/disk operations and registers callbacks/promises while continuing to serve other requests on the event loop. However, CPU-bound JavaScript (e.g., sorting millions of items or heavy synchronous crypto) runs on the single main thread and *does* block all concurrent users.",
    keyTakeaway: "Node excels at concurrent I/O, not heavy synchronous CPU work on the main thread."
  },
  {
    id: "mern-basic-094",
    number: 94,
    topic: "Node.js & REST Fundamentals",
    question: "What is a `Buffer` in Node.js, and how do you convert between UTF-8 strings and Base64?",
    answer:
      "A `Buffer` is a fixed-size chunk of raw binary memory allocated outside V8's regular JS heap (extending `Uint8Array`). Node uses Buffers for TCP streams, file reads, and binary payloads, and provides built-in encoding conversions like `'utf8'`, `'hex'`, and `'base64'`.",
    code: `const buf = Buffer.from("mern-stack", "utf8");
const b64 = buf.toString("base64"); // "bWVybi1zdGFjaw=="
const decoded = Buffer.from(b64, "base64").toString("utf8");`,
    language: "javascript",
    keyTakeaway: "`Buffer` handles raw binary data in Node and easily encodes/decodes UTF-8, hex, and Base64."
  },
  {
    id: "mern-basic-095",
    number: 95,
    topic: "Node.js & REST Fundamentals",
    question: "How do the standard `URL` and `URLSearchParams` APIs work in Node.js?",
    answer:
      "Node includes the WHATWG `URL` and `URLSearchParams` globals (the same APIs available in browsers), replacing the legacy `url.parse()` API. They safely parse protocol, host, pathname, and query parameters, and automatically handle URL percent-encoding.",
    code: `const url = new URL("https://api.example.com/items?page=2&tag=mern");
console.log(url.pathname);              // "/items"
console.log(url.searchParams.get("tag")); // "mern"
url.searchParams.set("page", "3");`,
    language: "javascript",
    keyTakeaway: "Prefer standard `new URL()` and `URLSearchParams` over legacy `url.parse()` for safe parsing and query building."
  },
  {
    id: "mern-basic-096",
    number: 96,
    topic: "Node.js & REST Fundamentals",
    question: "What makes an API 'RESTful' in a MERN backend?",
    answer:
      "REST (Representational State Transfer) organizes APIs around resource nouns (`/api/users`, `/api/orders/:id`) rather than action verbs (`/getUser`), uses standard HTTP methods (`GET`, `POST`, `PUT`/`PATCH`, `DELETE`) for operations, returns appropriate HTTP status codes, and remains **stateless** (every request contains all auth/context needed without server session memory).",
    keyTakeaway: "REST uses noun-based resource URLs, HTTP verbs for actions, meaningful status codes, and stateless requests."
  },
  {
    id: "mern-basic-097",
    number: 97,
    topic: "Node.js & REST Fundamentals",
    question: "What do the HTTP status code categories 2xx, 3xx, 4xx, and 5xx signify?",
    answer:
      "`2xx` indicates success (`200 OK`, `201 Created`, `204 No Content`). `3xx` indicates redirection or cache validation (`301`, `302`, `304 Not Modified`). `4xx` indicates client errors (bad input `400`, auth `401`/`403`, missing `404`, conflict `409`, rate limit `429`). `5xx` indicates server-side failures (`500`, `502`, `503`).",
    keyTakeaway: "2xx = success, 3xx = redirect/cache, 4xx = client error, 5xx = server error."
  },
  {
    id: "mern-basic-098",
    number: 98,
    topic: "Node.js & REST Fundamentals",
    question: "What common pitfalls occur with `JSON.stringify()` and `JSON.parse()` in MERN apps?",
    answer:
      "`JSON.stringify()` silently drops `undefined` object properties, functions, and Symbols, converts `Date` objects to ISO strings, converts `NaN`/`Infinity` to `null`, and throws a `TypeError` on circular references or `BigInt`. `JSON.parse()` throws a `SyntaxError` on malformed input, so always wrap untrusted `JSON.parse()` calls in `try/catch`.",
    keyTakeaway: "`JSON.stringify()` drops `undefined`/functions and throws on circular refs/`BigInt`; always guard `JSON.parse()` with `try/catch`."
  },
  {
    id: "mern-basic-099",
    number: 99,
    topic: "Node.js & REST Fundamentals",
    question: "How does Node's built-in `--watch` flag compare to `nodemon` during development?",
    answer:
      "Since Node 18.11+ (stabilized in Node 20/22), `node --watch server.js` restarts the server automatically when imported files change, eliminating the need to install `nodemon` as a devDependency for basic file watching.",
    code: `// package.json scripts
{
  "scripts": {
    "dev": "node --watch --env-file=.env server.js",
    "start": "node server.js"
  }
}`,
    language: "json",
    keyTakeaway: "`node --watch` natively restarts Node on file edits, replacing `nodemon` for straightforward dev workflows."
  },
  {
    id: "mern-basic-100",
    number: 100,
    topic: "Node.js & REST Fundamentals",
    question: "What does `npx` do compared to `npm install -g`?",
    answer:
      "`npx` executes a package binary (checking local `node_modules/.bin` first, or downloading it temporarily if absent) without polluting global system packages. This ensures scaffolding tools like `create-vite` or project CLIs always run at an exact version.",
    keyTakeaway: "`npx` runs local or on-demand npm binaries without needing global installs."
  },
  {
    id: "mern-basic-101",
    number: 101,
    topic: "Node.js & REST Fundamentals",
    question: "How can you generate UUIDs natively in modern Node.js without installing the `uuid` package?",
    answer:
      "Node's built-in `node:crypto` module provides `crypto.randomUUID()`, which generates cryptographically strong RFC 4122 v4 UUID strings natively with zero external dependencies.",
    code: `import { randomUUID } from "node:crypto";

const requestId = randomUUID(); // e.g. "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d"`,
    language: "javascript",
    keyTakeaway: "Use `crypto.randomUUID()` from `node:crypto` for zero-dependency v4 UUIDs."
  },
  {
    id: "mern-basic-102",
    number: 102,
    topic: "Node.js & REST Fundamentals",
    question: "What is a CORS preflight (`OPTIONS`) request, and when does the browser send one?",
    answer:
      "Before sending non-simple cross-origin requests—such as `PUT`/`DELETE`, `POST` with `Content-Type: application/json`, or requests with an `Authorization` header—the browser automatically sends an `OPTIONS` preflight request asking the server which methods and headers are permitted. The Express `cors` middleware answers this automatically with `204` and `Access-Control-Allow-*` headers.",
    keyTakeaway: "Requests with `application/json`, `Authorization`, or `PUT`/`DELETE` trigger an automatic browser `OPTIONS` preflight check."
  },
  {
    id: "mern-basic-103",
    number: 103,
    topic: "Node.js & REST Fundamentals",
    question: "How do Vite dev proxy settings help connect a React frontend to an Express API locally?",
    answer:
      "Configuring `server.proxy` in `vite.config.js` forwards `/api/*` requests from the Vite dev server (`localhost:5173`) to Express (`localhost:5000`) on the server side. Because the browser sees every request going to the same origin (`5173`), it avoids CORS errors in dev and mimics a single-origin reverse proxy in production.",
    code: `// vite.config.js
export default {
  server: {
    proxy: {
      "/api": "http://localhost:5000"
    }
  }
};`,
    language: "javascript",
    keyTakeaway: "A Vite dev proxy routes `/api` calls through the same origin, avoiding CORS issues and matching production reverse proxies."
  },
  {
    id: "mern-basic-104",
    number: 104,
    topic: "Node.js & REST Fundamentals",
    question: "What is the role of `express.urlencoded({ extended: true })`?",
    answer:
      "It parses incoming `application/x-www-form-urlencoded` payloads (standard HTML form submissions) into `req.body`. Setting `extended: true` uses the `qs` library, allowing nested objects and arrays (e.g., `user[name]=Rohan`), whereas `extended: false` uses Node's simpler `querystring` parser.",
    keyTakeaway: "`express.urlencoded({ extended: true })` parses HTML form payloads including nested key syntax into `req.body`."
  },
  {
    id: "mern-basic-105",
    number: 105,
    topic: "Node.js & REST Fundamentals",
    question: "Walk through the complete end-to-end data flow of a user creating a record in a MERN application.",
    answer:
      "1) User submits a controlled React form calling `e.preventDefault()`. 2) React dispatches `fetch('/api/tasks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })`. 3) Express receives the request, `express.json()` parses `req.body`, and route/auth middleware validates it. 4) Node/MongoDB driver inserts the BSON document into MongoDB and returns the created document with `_id`. 5) Express responds with `201 Created` JSON. 6) React updates state immutably so the Virtual DOM re-renders the new item.",
    keyTakeaway: "MERN flows React form -> JSON `fetch` -> Express middleware -> MongoDB insert -> `201` JSON response -> React state re-render."
  }
];

