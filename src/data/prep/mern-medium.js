export const QUESTIONS = [
  {
    id: "mern-medium-001",
    number: 1,
    topic: "Mongoose & MongoDB Modeling",
    question: "How do a Mongoose `Schema` and a Mongoose `Model` differ?",
    answer:
      "A `Schema` defines the structure, data types, defaults, validation rules, indexes, and hooks for documents in a collection. A `Model` is a compiled constructor function generated from a `Schema` via `mongoose.model('User', userSchema)` that binds the schema to a specific MongoDB collection and exposes query and persistence methods (`find`, `create`, `updateOne`).",
    code: `import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true }
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);`,
    language: "javascript",
    keyTakeaway: "Schemas define shape and behavior; Models are the compiled constructors used to query and write documents."
  },
  {
    id: "mern-medium-002",
    number: 2,
    topic: "Mongoose & MongoDB Modeling",
    question: "Why does `findByIdAndUpdate()` skip Mongoose validation by default, and how do you fix it?",
    answer:
      "Mongoose runs schema validators automatically on `.save()` and `.create()`, but update queries (`updateOne`, `findOneAndUpdate`, `findByIdAndUpdate`) bypass validators by default for historical performance reasons. Pass `{ runValidators: true, new: true }` (or `returnDocument: 'after'`) in the options object to enforce schema validation on updates.",
    code: `const updatedUser = await User.findByIdAndUpdate(
  req.params.id,
  { $set: { role: req.body.role } },
  { new: true, runValidators: true }
);`,
    language: "javascript",
    keyTakeaway: "Always pass `runValidators: true` on Mongoose update queries or invalid values can slip past schema rules."
  },
  {
    id: "mern-medium-003",
    number: 3,
    topic: "Mongoose & MongoDB Modeling",
    question: "How does Mongoose `.populate()` work under the hood, and what are its performance implications?",
    answer:
      "`.populate('author', 'name avatar')` simulates a join on the application side: Mongoose first executes the primary query, collects the referenced `ObjectId`s, and then runs an extra `$in` query against the referenced collection before stitching the documents together in Node.js memory. Because it issues additional round-trips and transfers extra data, always project only needed fields and consider embedding or `$lookup` for heavy queries.",
    code: `const posts = await Post.find({ published: true })
  .populate({
    path: "author",
    select: "name avatar -_id"
  })
  .sort({ createdAt: -1 });`,
    language: "javascript",
    keyTakeaway: "`.populate()` performs extra `$in` queries in Node memory rather than a database-level join—always restrict populated fields with `select`."
  },
  {
    id: "mern-medium-004",
    number: 4,
    topic: "Mongoose & MongoDB Modeling",
    question: "What does `.lean()` do in Mongoose, and when should you use it vs full Mongoose documents?",
    answer:
      "Normally, Mongoose hydrates query results into heavy `MongooseDocument` instances containing change tracking, getters/setters, virtuals, and `.save()` methods. Calling `.lean()` skips hydration and returns plain JavaScript objects directly, cutting memory usage and CPU overhead dramatically on read-only Express GET endpoints.",
    code: `// Fast read-only API query returning plain JS objects
const products = await Product.find({ active: true })
  .select("title price slug")
  .lean();`,
    language: "javascript",
    keyTakeaway: "Use `.lean()` on read-only queries for much faster serialization and lower memory usage, keeping in mind you lose `.save()` and default virtuals."
  },
  {
    id: "mern-medium-005",
    number: 5,
    topic: "Mongoose & MongoDB Modeling",
    question: "How do Mongoose virtuals work, and why aren't they included in `res.json(doc)` by default?",
    answer:
      "Virtuals are computed properties derived from stored document fields (like `fullName` from `firstName` + `lastName`) that are not persisted to MongoDB. By default, `doc.toJSON()` and `doc.toObject()` omit virtuals unless you enable `{ toJSON: { virtuals: true }, toObject: { virtuals: true } }` in the schema options.",
    code: `const userSchema = new mongoose.Schema(
  { firstName: String, lastName: String },
  { toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

userSchema.virtual("fullName").get(function () {
  return \`\${this.firstName} \${this.lastName}\`;
});`,
    language: "javascript",
    keyTakeaway: "Enable `toJSON: { virtuals: true }` on the schema if Express `res.json()` should serialize virtual properties."
  },
  {
    id: "mern-medium-006",
    number: 6,
    topic: "Mongoose & MongoDB Modeling",
    question: "Why doesn't a `pre('save')` hook run during `User.findByIdAndUpdate()`, and how do you handle password hashing safely?",
    answer:
      "`pre('save')` is a *document middleware* that only runs on `.save()` and `.create()`, whereas `findByIdAndUpdate` triggers *query middleware* (`pre('findOneAndUpdate')`) where `this` is the Query object, not the document. Either update passwords via `user.save()` after fetching, or register a `pre('findOneAndUpdate')` hook checking `this.getUpdate()`.",
    code: `userSchema.pre("save", async function () {
  if (!this.isModified("passwordHash")) return;
  this.passwordHash = await bcrypt.hash(this.passwordHash, 12);
});`,
    language: "javascript",
    keyTakeaway: "`pre('save')` never fires on `findOneAndUpdate`/`updateOne`; check `this.isModified()` inside `pre('save')` and update passwords via `.save()`."
  },
  {
    id: "mern-medium-007",
    number: 7,
    topic: "Mongoose & MongoDB Modeling",
    question: "How do `select: false` and `+fieldName` work for sensitive fields like `passwordHash`?",
    answer:
      "Setting `select: false` on a schema path excludes that field from all default Mongoose queries (`find`, `findOne`) so password hashes are never accidentally leaked in API responses. When an auth route explicitly needs it (like login), chain `.select('+passwordHash')` to opt back in.",
    code: `// Schema: passwordHash: { type: String, required: true, select: false }
const user = await User.findOne({ email }).select("+passwordHash");`,
    language: "javascript",
    keyTakeaway: "Mark sensitive columns with `select: false` by default and explicitly include them via `.select('+field')` only during authentication."
  },
  {
    id: "mern-medium-008",
    number: 8,
    topic: "Mongoose & MongoDB Modeling",
    question: "Why is `unique: true` in a Mongoose schema NOT a validator, and how should you handle duplicate key errors?",
    answer:
      "`unique: true` simply instructs Mongoose to build a MongoDB unique index (`createIndex({ email: 1 }, { unique: true })`). If an insert or update violates uniqueness, MongoDB throws a driver error with `err.code === 11000` (not a Mongoose `ValidationError`). Your error middleware should catch `err.code === 11000` and return HTTP `409 Conflict`.",
    code: `if (err.code === 11000) {
  const field = Object.keys(err.keyValue || {})[0] || "field";
  return res.status(409).json({ error: \`Duplicate value for \${field}\` });
}`,
    language: "javascript",
    keyTakeaway: "`unique: true` creates a database index that raises Mongo error `11000`, which should map to HTTP `409 Conflict`."
  },
  {
    id: "mern-medium-009",
    number: 9,
    topic: "Mongoose & MongoDB Modeling",
    question: "What is `refPath` in Mongoose, and when is it useful?",
    answer:
      "While `ref: 'Post'` hardcodes a reference to one model, `refPath: 'targetType'` enables dynamic polymorphic references where the target model name is read from another field on the same document (e.g., a `Notification` or `Comment` pointing to either a `Post` or a `Video`).",
    code: `const commentSchema = new mongoose.Schema({
  body: String,
  targetId: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: "targetModel" },
  targetModel: { type: String, required: true, enum: ["Post", "Video"] }
});`,
    language: "javascript",
    keyTakeaway: "`refPath` lets `.populate()` dynamically resolve references across multiple collections based on a document field."
  },
  {
    id: "mern-medium-010",
    number: 10,
    topic: "Mongoose & MongoDB Modeling",
    question: "How do Mongoose discriminators model inheritance within a single collection?",
    answer:
      "Discriminators (`BaseModel.discriminator('Name', childSchema)`) store documents with shared base fields and specialized subtype fields in the *same* MongoDB collection, distinguished by an automatic discriminator key (`__t`). This lets you query all events together via the base model or specific subtypes via discriminator models.",
    code: `const Event = mongoose.model("Event", baseEventSchema);
const ClickEvent = Event.discriminator("Click", new mongoose.Schema({ elementId: String }));`,
    language: "javascript",
    keyTakeaway: "Discriminators store polymorphic subtypes in one collection using a `__t` key while keeping subtype schemas distinct."
  },
  {
    id: "mern-medium-011",
    number: 11,
    topic: "Mongoose & MongoDB Modeling",
    question: "What do Mongoose's `strict` and `strictQuery` schema options control?",
    answer:
      "`strict: true` (default) strips out any fields passed to `.create()` or `.save()` that are not defined in the schema, preventing unwanted keys from persisting. `strictQuery: true` (default in Mongoose 7+) strips unknown fields from query filter objects (e.g., `User.find({ unknownField: 1 })`) instead of querying against them.",
    keyTakeaway: "`strict` filters unknown document fields on writes; `strictQuery` filters unknown query criteria on reads."
  },
  {
    id: "mern-medium-012",
    number: 12,
    topic: "Mongoose & MongoDB Modeling",
    question: "When should you use `Model.exists(filter)` instead of `Model.findOne(filter)`?",
    answer:
      "When you only need to check whether a matching document exists (e.g., checking duplicate email or ownership), `Model.exists(filter)` automatically applies `select: { _id: 1 }`, `limit(1)`, and `lean()`, returning `{ _id }` or `null` without fetching or hydrating the full document.",
    code: `const alreadyExists = await User.exists({ email: req.body.email });
if (alreadyExists) {
  return res.status(409).json({ error: "Email already registered" });
}`,
    language: "javascript",
    keyTakeaway: "`Model.exists()` checks existence using only `_id` and `lean()`, avoiding unnecessary payload transfer and hydration."
  },
  {
    id: "mern-medium-013",
    number: 13,
    topic: "Mongoose & MongoDB Modeling",
    question: "What is the difference between embedding a child `Schema` vs a plain nested object in Mongoose?",
    answer:
      "Embedding a dedicated `new mongoose.Schema(...)` creates true Mongoose subdocuments: each item in an array gets its own `_id` by default (useful for targeting/deleting an address via `id()`), supports its own defaults/validators/middleware, and validates atomically with the parent. Plain nested objects simply group keys without subdocument `_id`s or isolated hooks.",
    keyTakeaway: "Nested `Schema`s create true subdocuments with individual `_id`s and validators; plain object literals only group fields."
  },
  {
    id: "mern-medium-014",
    number: 14,
    topic: "Mongoose & MongoDB Modeling",
    question: "Why does modifying a `Schema.Types.Mixed` field in Mongoose require `doc.markModified('field')`?",
    answer:
      "Because `Mixed` allows arbitrary unstructured objects, Mongoose cannot automatically detect deep mutations inside it (like `doc.metadata.theme = 'dark'`). Calling `doc.markModified('metadata')` before `doc.save()` tells Mongoose to include that field in the `$set` update payload.",
    code: `user.preferences.theme = "dark";
user.markModified("preferences");
await user.save();`,
    language: "javascript",
    keyTakeaway: "Always call `doc.markModified('path')` after mutating a `Mixed` field before calling `.save()`."
  },
  {
    id: "mern-medium-015",
    number: 15,
    topic: "Mongoose & MongoDB Modeling",
    question: "How do `schema.methods` (instance methods) and `schema.statics` (static methods) differ in Mongoose?",
    answer:
      "`schema.methods` attaches functions to individual document instances (where `this` is the document, e.g., `user.comparePassword(plain)`). `schema.statics` attaches functions to the `Model` class itself (where `this` is the Model, e.g., `User.findByEmail(email)`). Never use arrow functions for either, as arrow functions lose dynamic `this` binding.",
    code: `userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.passwordHash);
};

userSchema.statics.findActiveByEmail = function (email) {
  return this.findOne({ email, isActive: true });
};`,
    language: "javascript",
    keyTakeaway: "Use `methods` for per-document logic and `statics` for model-level queries, always using regular `function` expressions so `this` binds."
  },
  {
    id: "mern-medium-016",
    number: 16,
    topic: "Mongoose & MongoDB Modeling",
    question: "How can you cleanly strip `__v` and sensitive properties globally whenever Mongoose documents serialize to JSON?",
    answer:
      "Define a `toJSON` `transform` function in your schema options. Whenever Express calls `res.json(doc)`, `JSON.stringify` invokes `doc.toJSON()`, letting you delete internal fields like `__v` and `passwordHash` and optionally rename `_id` to `id` in one central place.",
    code: `userSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    delete ret.passwordHash;
    return ret;
  }
});`,
    language: "javascript",
    keyTakeaway: "A schema-level `toJSON.transform` guarantees consistent, leak-free API serialization across all routes."
  },
  {
    id: "mern-medium-017",
    number: 17,
    topic: "Mongoose & MongoDB Modeling",
    question: "What does `immutable: true` do on a Mongoose schema field?",
    answer:
      "Setting `immutable: true` (for example on `createdBy` or `tenantId`) lets the field be set when the document is created, then silently ignores any subsequent attempts to modify it via `.save()` or `findOneAndUpdate()`.",
    keyTakeaway: "`immutable: true` prevents accidental overwrites of ownership or audit fields after initial creation."
  },
  {
    id: "mern-medium-018",
    number: 18,
    topic: "Mongoose & MongoDB Modeling",
    question: "How should you handle `CastError` and `ValidationError` in Express error middleware?",
    answer:
      "A Mongoose `CastError` happens when a malformed value (like `'abc'` for an `ObjectId` route param) fails type casting, while `ValidationError` aggregates failed schema validators into `err.errors`. Both represent bad client input and should be translated into HTTP `400 Bad Request` with clear field messages.",
    code: `if (err.name === "CastError") {
  return res.status(400).json({ error: \`Invalid \${err.path}: \${err.value}\` });
}
if (err.name === "ValidationError") {
  const details = Object.values(err.errors).map((e) => e.message);
  return res.status(400).json({ error: "Validation failed", details });
}`,
    language: "javascript",
    keyTakeaway: "Map Mongoose `CastError` and `ValidationError` to `400 Bad Request` instead of letting them leak as `500` server errors."
  },
  {
    id: "mern-medium-019",
    number: 19,
    topic: "Mongoose & MongoDB Modeling",
    question: "What is connection pooling in Mongoose/MongoDB driver, and how should you manage connections in Express?",
    answer:
      "Mongoose maintains a pool of persistent TCP sockets to MongoDB (default `maxPoolSize: 100` in modern drivers). Call `mongoose.connect()` once at server startup—never inside individual route handlers—so Express requests reuse pooled connections without paying TCP/TLS/SCRAM handshake costs per request.",
    keyTakeaway: "Connect once at startup so MongoDB's driver connection pool serves concurrent requests efficiently."
  },
  {
    id: "mern-medium-020",
    number: 20,
    topic: "Mongoose & MongoDB Modeling",
    question: "How do you write an asynchronous custom validator in Mongoose (e.g., checking cross-field rules)?",
    answer:
      "Define `validate: { validator(value) { ... }, message: '...' }` on a schema field. Inside a regular `function`, `this` refers to the document on `.save()` (allowing cross-field checks like `endDate > this.startDate`), though on `updateOne` `this` is the Query unless you fetch the update via `this.getUpdate()`.",
    code: `const eventSchema = new mongoose.Schema({
  startDate: { type: Date, required: true },
  endDate: {
    type: Date,
    required: true,
    validate: {
      validator: function (val) {
        return val > this.startDate;
      },
      message: "endDate must be after startDate"
    }
  }
});`,
    language: "javascript",
    keyTakeaway: "Custom `validate` functions enforce cross-field invariants on save, while Zod/Joi middleware validates request payloads upfront."
  },
  {
    id: "mern-medium-021",
    number: 21,
    topic: "Mongoose & MongoDB Modeling",
    question: "How does `populate()` handle virtual populate (reverse one-to-many without storing an array of IDs on the parent)?",
    answer:
      "Instead of storing a growing array of `postIds` on a `User` document, define a virtual field (`posts`) on `userSchema` specifying `ref: 'Post'`, `localField: '_id'`, and `foreignField: 'author'`. Calling `User.findById(id).populate('posts')` queries `Post` by `author` without bloating the `User` document.",
    code: `userSchema.virtual("posts", {
  ref: "Post",
  localField: "_id",
  foreignField: "author"
});`,
    language: "javascript",
    keyTakeaway: "Virtual populate resolves reverse one-to-many relationships without storing unbounded ID arrays on parent documents."
  },
  {
    id: "mern-medium-022",
    number: 22,
    topic: "Mongoose & MongoDB Modeling",
    question: "How can you implement soft deletes consistently in Mongoose?",
    answer:
      "Add `deletedAt: { type: Date, default: null }` to the schema and attach a `pre(/^find/)` query hook that automatically appends `{ deletedAt: null }` unless a query explicitly sets `{ includeDeleted: true }` in its options (or uses `setOptions`). Remember to also exclude deleted docs in aggregation pipelines explicitly.",
    code: `taskSchema.pre(/^find/, function () {
  if (!this.getOptions().includeDeleted) {
    this.where({ deletedAt: null });
  }
});`,
    language: "javascript",
    keyTakeaway: "A `pre(/^find/)` query hook enforces soft-delete filtering automatically across find queries, with an opt-out query option."
  },
  {
    id: "mern-medium-023",
    number: 23,
    topic: "Mongoose & MongoDB Modeling",
    question: "What does `timestamps: true` add to a Mongoose schema, and does `updateOne` update `updatedAt`?",
    answer:
      "Passing `{ timestamps: true }` adds `createdAt` and `updatedAt` Date fields to the schema. Mongoose automatically sets both on document creation and updates `updatedAt` on `.save()`, `updateOne()`, `updateMany()`, and `findOneAndUpdate()`.",
    keyTakeaway: "`timestamps: true` automatically manages `createdAt` and `updatedAt` across saves and Mongoose update queries."
  },
  {
    id: "mern-medium-024",
    number: 24,
    topic: "Mongoose & MongoDB Modeling",
    question: "What is the purpose of `schema.query` custom query helpers in Mongoose?",
    answer:
      "`schema.query` lets you add chainable helper methods to a Model's `Query` prototype (like `.byTenant(tenantId)` or `.active()`), keeping reusable query predicates composable and DRY across controllers.",
    code: `postSchema.query.published = function () {
  return this.where({ status: "published", publishedAt: { $lte: new Date() } });
};

const feed = await Post.find().published().sort({ publishedAt: -1 });`,
    language: "javascript",
    keyTakeaway: "`schema.query` extends Mongoose's fluent query builder with reusable domain predicates."
  },
  {
    id: "mern-medium-025",
    number: 25,
    topic: "Mongoose & MongoDB Modeling",
    question: "What is the difference between `Model.create()` and `Model.insertMany()` in Mongoose?",
    answer:
      "`Model.create(docs)` instantiates Mongoose documents and runs `.save()` (firing `pre('save')` hooks and validation) for each document individually in parallel. `Model.insertMany(docs)` validates each document against the schema and sends a single batch `insert` command to MongoDB—skipping `save` middleware (unless `insertMany` middleware is defined)—making it far faster for bulk seeding.",
    keyTakeaway: "`insertMany()` executes a single bulk DB write and skips `pre('save')` hooks, making it ideal for bulk imports."
  },
  {
    id: "mern-medium-026",
    number: 26,
    topic: "Mongoose & MongoDB Modeling",
    question: "How do `get` and `set` schema modifiers work in Mongoose?",
    answer:
      "`set` transforms a value before it is stored in the document (e.g., trimming/lowercasing or converting dollars to integer cents), while `get` transforms the stored value when accessed on a hydrated document. Note that getters do not run on `.lean()` queries or automatically in `toJSON` unless `{ getters: true }` is enabled.",
    keyTakeaway: "`set` normalizes values on write; `get` formats values on hydrated reads (requiring `toJSON: { getters: true }` if serialized)."
  },
  {
    id: "mern-medium-027",
    number: 27,
    topic: "Express Middleware & API Design",
    question: "How do you distinguish operational errors from programmer bugs in an Express global error handler?",
    answer:
      "Operational errors are expected runtime failures (invalid input `400`, unauthorized `401`, missing record `404`) represented by a custom `AppError` class with `isOperational = true` and `statusCode`. Programmer errors (TypeErrors, null dereferences) lack `isOperational`: in production, log the full stack internally and send a generic `500` message without leaking internal details.",
    code: `export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

export function errorHandler(err, req, res, _next) {
  const status = err.isOperational ? err.statusCode : 500;
  const message = err.isOperational ? err.message : "Something went wrong";
  if (!err.isOperational) console.error("UNEXPECTED:", err);
  res.status(status).json({ error: message });
}`,
    language: "javascript",
    keyTakeaway: "Use a custom `AppError` (`isOperational: true`) so expected client errors return clean messages while unexpected bugs hide stack traces in prod."
  },
  {
    id: "mern-medium-028",
    number: 28,
    topic: "Express Middleware & API Design",
    question: "How does a `catchAsync` wrapper clean up async Express 4 route handlers?",
    answer:
      "`catchAsync(fn)` wraps an async controller function and attaches `.catch(next)` to the returned Promise. Any thrown error or rejected `await` inside the controller automatically forwards to Express's 4-argument error middleware without repeating `try/catch` blocks in every route.",
    code: `export const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

router.get("/orders", catchAsync(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).lean();
  res.json(orders);
}));`,
    language: "javascript",
    keyTakeaway: "`catchAsync` eliminates repetitive `try/catch` boilerplate in Express 4 by forwarding promise rejections directly to `next`."
  },
  {
    id: "mern-medium-029",
    number: 29,
    topic: "Express Middleware & API Design",
    question: "How do you configure CORS in Express for multiple allowed origins with credentials (cookies)?",
    answer:
      "When `credentials: true` is set, `Access-Control-Allow-Origin` CANNOT be `*`; browsers reject wildcard origins with credentials. Pass an `origin` callback function that validates `req.headers.origin` against an allowlist and sets `Vary: Origin` (handled automatically by the `cors` package), plus `maxAge` to cache preflight responses.",
    code: `const allowedOrigins = new Set(process.env.CORS_ORIGINS.split(","));

app.use(cors({
  origin(origin, callback) {
    // Allow non-browser tools (curl/Postman with no Origin) or allowlisted origins
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new AppError("Not allowed by CORS", 403));
  },
  credentials: true,
  maxAge: 86400
}));`,
    language: "javascript",
    keyTakeaway: "With `credentials: true`, validate incoming origins against an explicit allowlist rather than using `*`, and set `maxAge` to reduce preflights."
  },
  {
    id: "mern-medium-030",
    number: 30,
    topic: "Express Middleware & API Design",
    question: "How does `express-rate-limit` protect Express APIs, and why does its default store fall short in multi-instance deployments?",
    answer:
      "`express-rate-limit` tracks request counts per IP (or custom `keyGenerator`) over a time window and returns `429 Too Many Requests` with `RateLimit-*` headers when exceeded. Its default `MemoryStore` lives inside a single Node process, so horizontal scaling across multiple workers/containers requires a shared store like Redis (`rate-limit-redis`).",
    code: `import rateLimit from "express-rate-limit";

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many attempts, please try again later." }
});`,
    language: "javascript",
    keyTakeaway: "Rate-limit sensitive routes like `/login`; swap the default in-memory store for Redis when running multiple Node instances."
  },
  {
    id: "mern-medium-031",
    number: 31,
    topic: "Express Middleware & API Design",
    question: "How do you build reusable request validation middleware with Zod (or Joi) in Express?",
    answer:
      "Write a higher-order middleware `validate(schema)` that parses `req.body`, `req.query`, and `req.params` before controllers run, strips unknown fields (preventing mass-assignment), replaces `req.body` with the sanitized/coerced output, and returns `400` with structured field errors on failure.",
    code: `export const validateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: "Invalid request body",
      issues: result.error.flatten().fieldErrors
    });
  }
  req.body = result.data; // Stripped & type-coerced payload
  next();
};`,
    language: "javascript",
    keyTakeaway: "Validating and replacing `req.body` via Zod middleware stops bad types and mass-assignment fields before reaching Mongoose."
  },
  {
    id: "mern-medium-032",
    number: 32,
    topic: "Express Middleware & API Design",
    question: "What security headers does `helmet()` add to an Express application?",
    answer:
      "`helmet()` bundles security-focused HTTP headers: `Content-Security-Policy` (restricts script/asset origins to mitigate XSS), `X-Content-Type-Options: nosniff` (stops MIME sniffing), `Strict-Transport-Security` (enforces HTTPS), `X-Frame-Options` / `frame-ancestors` (prevents clickjacking), and removes `X-Powered-By: Express`.",
    keyTakeaway: "`helmet()` sets hardened default HTTP headers and hides `X-Powered-By` in one middleware call."
  },
  {
    id: "mern-medium-033",
    number: 33,
    topic: "Express Middleware & API Design",
    question: "What does `compression` middleware do in Express, and when might you turn it off or offload it?",
    answer:
      "`compression()` compresses HTTP response bodies (JSON, HTML, JS) with gzip or Brotli based on the client's `Accept-Encoding` header, shrinking bandwidth usage. In production behind Nginx/Cloudflare, compression is often offloaded to the reverse proxy/CDN to save Node CPU cycles, and must be disabled for SSE streams or sensitive BREACH-exposed endpoints.",
    keyTakeaway: "`compression()` shrinks JSON payloads via gzip/Brotli, though reverse proxies/CDNs often handle it more efficiently in production."
  },
  {
    id: "mern-medium-034",
    number: 34,
    topic: "Express Middleware & API Design",
    question: "How do you handle file uploads securely with `multer` in a MERN backend?",
    answer:
      "Configure `multer` with `limits: { fileSize: ... }` (to prevent DoS memory/disk exhaustion) and a strict `fileFilter` checking MIME types and extensions. Use `memoryStorage` only for small files forwarded straight to S3/Cloudinary; for larger files, stream to disk or upload directly from React to S3 using presigned URLs.",
    code: `import multer from "multer";

export const uploadAvatar = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    cb(allowed.includes(file.mimetype) ? null : new Error("Invalid file type"), allowed.includes(file.mimetype));
  }
});`,
    language: "javascript",
    keyTakeaway: "Always enforce `limits.fileSize` and `fileFilter` in `multer`, and avoid buffering large uploads in RAM."
  },
  {
    id: "mern-medium-035",
    number: 35,
    topic: "Express Middleware & API Design",
    question: "How does `cookie-parser` work, and what is the difference between `req.cookies` and `req.signedCookies`?",
    answer:
      "`cookie-parser` parses the incoming `Cookie` header into `req.cookies`. If initialized with a secret (`cookieParser(process.env.COOKIE_SECRET)`), cookies set with `{ signed: true }` are HMAC-signed and verified automatically—appearing in `req.signedCookies` only if untampered (`false` if tampered).",
    code: `app.use(cookieParser(process.env.COOKIE_SECRET));

res.cookie("prefs", "compact", { signed: true, httpOnly: true, sameSite: "lax" });
// Later: console.log(req.signedCookies.prefs);`,
    language: "javascript",
    keyTakeaway: "Signed cookies detect client-side tampering via HMAC (`req.signedCookies`), though their values remain readable unless encrypted."
  },
  {
    id: "mern-medium-036",
    number: 36,
    topic: "Express Middleware & API Design",
    question: "Why do webhook endpoints (like Stripe) need the raw request body via `express.raw()` or `express.json({ verify })`?",
    answer:
      "Webhook providers compute an HMAC signature over the exact raw bytes sent over the wire. If `express.json()` parses and re-stringifies the object, whitespace or key ordering changes break signature verification. Preserve the raw `Buffer` using `express.raw({ type: 'application/json' })` on the webhook route before global `express.json()`.",
    code: `// Mount BEFORE global app.use(express.json())
app.post(
  "/api/webhooks/stripe",
  express.raw({ type: "application/json" }),
  (req, res) => {
    const signature = req.get("stripe-signature");
    // Verify signature against req.body (Buffer)
    res.sendStatus(200);
  }
);`,
    language: "javascript",
    keyTakeaway: "Register `express.raw()` on webhook routes before `express.json()` so HMAC signatures verify against the exact raw bytes."
  },
  {
    id: "mern-medium-037",
    number: 37,
    topic: "Express Middleware & API Design",
    question: "How does `ETag` caching work in Express to produce `304 Not Modified` responses?",
    answer:
      "Express enables weak `ETag` generation by default for `res.send()` / `res.json()`. When a client sends `If-None-Match` matching the computed `ETag` hash, Express automatically responds with `304 Not Modified` and an empty body, saving bandwidth (though your route handler still ran unless you short-circuit earlier).",
    keyTakeaway: "Express computes `ETag` headers automatically so identical responses return lightweight `304 Not Modified` statuses."
  },
  {
    id: "mern-medium-038",
    number: 38,
    topic: "Express Middleware & API Design",
    question: "What is mass assignment in Express + Mongoose, and how do you prevent it?",
    answer:
      "Passing `req.body` directly into `User.create(req.body)` or `User.findByIdAndUpdate(id, req.body)` allows attackers to inject sensitive fields like `{ role: 'admin', isVerified: true }`. Prevent this by validating payloads with Zod/Joi (which strips extra keys) or explicitly picking allowed fields.",
    code: `// Unsafe: await User.create(req.body);
// Safe: destructure only permitted fields
const { name, email, password } = req.body;
await User.create({ name, email, passwordHash: password });`,
    language: "javascript",
    keyTakeaway: "Never pass raw `req.body` directly to Mongoose `create` or `update`; destructure or schema-strip allowed fields."
  },
  {
    id: "mern-medium-039",
    number: 39,
    topic: "Express Middleware & API Design",
    question: "How do you implement Server-Sent Events (SSE) in Express for real-time one-way updates?",
    answer:
      "Set `Content-Type: text/event-stream`, `Cache-Control: no-cache`, and `Connection: keep-alive`, call `res.flushHeaders()`, write messages formatted as `data: <json>\\n\\n`, and clean up timers/subscriptions when `req.on('close', ...)` fires.",
    code: `app.get("/api/events", (req, res) => {
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive"
  });
  res.flushHeaders();

  const timer = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: Date.now() })}\\n\\n\`);
  }, 5000);

  req.on("close", () => clearInterval(timer));
});`,
    language: "javascript",
    keyTakeaway: "SSE streams real-time server-to-client updates over standard HTTP using `text/event-stream` and `req.on('close')` cleanup."
  },
  {
    id: "mern-medium-040",
    number: 40,
    topic: "Express Middleware & API Design",
    question: "How do you serve a built React SPA alongside Express API routes without breaking client-side routing?",
    answer:
      "Mount all `/api/*` routes first, then serve the React build folder with `express.static()`, and finally add a `GET *` fallback serving `index.html` *only* for non-API requests so deep links like `/dashboard/settings` load React Router instead of returning a server 404.",
    code: `app.use("/api", apiRouter);
app.use(express.static(distPath));

app.get(/^\\/(?!api).*/, (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});`,
    language: "javascript",
    keyTakeaway: "Mount `/api` routes before `express.static()`, then fall back non-API GET routes to React's `index.html`."
  },
  {
    id: "mern-medium-041",
    number: 41,
    topic: "Express Middleware & API Design",
    question: "Why are idempotency keys important for `POST` endpoints like payments or order creation?",
    answer:
      "Because `POST` is not naturally idempotent, a network retry or double-click can submit the same payment twice. Accepting an `Idempotency-Key` header (stored in Redis or MongoDB with a TTL) lets Express detect duplicate requests and return the cached original response instead of re-executing the operation.",
    keyTakeaway: "Idempotency keys stored with a TTL make non-idempotent `POST` operations safe against client retries."
  },
  {
    id: "mern-medium-042",
    number: 42,
    topic: "Express Middleware & API Design",
    question: "How do you design clean API versioning in an Express backend?",
    answer:
      "Prefix routers with `/api/v1` (URI versioning) so breaking schema or payload changes can live side-by-side under `/api/v2` while older clients migrate gradually. Extract shared business logic into service modules so `v1` and `v2` controllers stay thin.",
    keyTakeaway: "Prefix routes with `/api/v1` and isolate business logic in services so breaking API evolutions don't disrupt existing clients."
  },
  {
    id: "mern-medium-043",
    number: 43,
    topic: "Express Middleware & API Design",
    question: "What is structured logging in Express (e.g., `pino-http`), and why prefer it over `console.log`?",
    answer:
      "`console.log` emits unstructured text synchronously or without request correlation. Structured loggers like `pino` emit fast, asynchronous JSON logs containing timestamp, log level, latency, status code, and a per-request `reqId`, making production logs searchable in tools like Datadog, Grafana Loki, or CloudWatch.",
    keyTakeaway: "Structured JSON loggers (`pino`) provide low-overhead, filterable production telemetry with per-request correlation IDs."
  },
  {
    id: "mern-medium-044",
    number: 44,
    topic: "Express Middleware & API Design",
    question: "How do you safely build dynamic sort and filter queries from `req.query` without exposing internal fields?",
    answer:
      "Never pass `req.query` directly to `Model.find(req.query)` or `.sort(req.query.sort)`, because attackers could probe `passwordHash` or inject `$where`/`$regex` operators. Whitelist allowed filter keys and sort columns explicitly.",
    code: `const ALLOWED_SORTS = new Set(["createdAt", "-createdAt", "price", "-price"]);
const sortBy = ALLOWED_SORTS.has(req.query.sort) ? req.query.sort : "-createdAt";

const filter = {};
if (typeof req.query.category === "string") {
  filter.category = req.query.category;
}
const items = await Product.find(filter).sort(sortBy).lean();`,
    language: "javascript",
    keyTakeaway: "Whitelist `req.query` keys and sort fields explicitly instead of forwarding query objects directly into Mongoose."
  },
  {
    id: "mern-medium-045",
    number: 45,
    topic: "Express Middleware & API Design",
    question: "How do you handle `req.accepts()` for content negotiation in Express?",
    answer:
      "`req.accepts(['json', 'html'])` inspects the incoming `Accept` HTTP header and returns the client's highest-priority supported format (or `false`). This allows a 404 or error handler to return JSON to API callers and HTML to browser page requests cleanly.",
    keyTakeaway: "`req.accepts()` matches the client's `Accept` header so Express can serve JSON to API calls and HTML to browser navigations."
  },
  {
    id: "mern-medium-046",
    number: 46,
    topic: "Express Middleware & API Design",
    question: "Why should business logic live in service modules rather than inside Express route callbacks?",
    answer:
      "Keeping route callbacks thin (parse/validate request -> call service -> send HTTP response) decouples domain logic from HTTP `req`/`res` objects. Services become easy to unit-test without mocking Express and can be reused across REST endpoints, background jobs, and CLI scripts.",
    keyTakeaway: "Thin controllers + pure service functions improve testability and decouple domain rules from HTTP transport."
  },
  {
    id: "mern-medium-047",
    number: 47,
    topic: "Express Middleware & API Design",
    question: "What happens if you attach `express.json()` without a payload size limit?",
    answer:
      "`express.json()` defaults to a `100kb` limit, which protects against huge payloads, whereas bumping it globally to `'50mb'` exposes the server to JSON parsing memory exhaustion (DoS). Keep the global limit tight (`100kb`) and raise it only on specific routes that genuinely need larger JSON bodies.",
    keyTakeaway: "Keep `express.json({ limit: '100kb' })` small globally and override limits only on routes that require larger bodies."
  },
  {
    id: "mern-medium-048",
    number: 48,
    topic: "Express Middleware & API Design",
    question: "What is the purpose of a `404` catch-all middleware before the global error handler?",
    answer:
      "When no route matches a request, Express normally responds with a default HTML `Cannot GET /...` page. Adding `app.use((req, res, next) => next(new AppError('Route not found', 404)))` after all routes funnels unmatched URLs into your JSON error handler consistently.",
    keyTakeaway: "Place a 404 middleware after all routes to return consistent JSON `404` responses via your error pipeline."
  },
  {
    id: "mern-medium-049",
    number: 49,
    topic: "Express Middleware & API Design",
    question: "How do `req.secure` and `Strict-Transport-Security` (HSTS) behave in local vs production Express apps?",
    answer:
      "`req.secure` checks whether the connection is HTTPS (or `X-Forwarded-Proto: https` when `trust proxy` is enabled). Production apps often redirect HTTP to HTTPS or enforce HSTS via `helmet`, while local dev skips HSTS so `http://localhost` isn't cached as HTTPS-only by the browser.",
    keyTakeaway: "Enable HTTPS enforcement and HSTS in production behind `trust proxy`, keeping local `localhost` HTTP unaffected."
  },
  {
    id: "mern-medium-050",
    number: 50,
    topic: "React Hooks & Intermediate Patterns",
    question: "What are the two main use cases for `useRef` in React, and how does mutating a ref differ from `useState`?",
    answer:
      "`useRef(initialValue)` returns a mutable `{ current }` object that persists across re-renders without triggering a re-render when `.current` changes. Use it to: 1) hold a reference to a DOM element (for focus, scroll, or measuring), and 2) store mutable instance-like values (timer IDs, previous values, WebSocket handles) that shouldn't cause UI re-renders.",
    code: `function FocusInput() {
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "Mutating `ref.current` persists across renders silently without triggering re-renders, unlike `useState` setters."
  },
  {
    id: "mern-medium-051",
    number: 51,
    topic: "React Hooks & Intermediate Patterns",
    question: "How do `forwardRef` and `useImperativeHandle` work (and how did React 19 simplify `ref` forwarding)?",
    answer:
      "Prior to React 19, parent components couldn't pass `ref` directly to function components without wrapping the child in `forwardRef((props, ref) => ...)`. React 19 allows `ref` as a regular prop! When a parent shouldn't access the raw DOM node directly, `useImperativeHandle(ref, () => ({ focus, reset }))` exposes only specific imperative methods.",
    code: `// Works in React 19+ (wrap with forwardRef in React 18)
function CustomModal({ ref }) {
  const dialogRef = useRef(null);
  useImperativeHandle(ref, () => ({
    open: () => dialogRef.current?.showModal(),
    close: () => dialogRef.current?.close()
  }));
  return <dialog ref={dialogRef} />;
}`,
    language: "jsx",
    keyTakeaway: "`useImperativeHandle` restricts what a parent `ref` can invoke; React 19 passes `ref` as a standard prop without `forwardRef`."
  },
  {
    id: "mern-medium-052",
    number: 52,
    topic: "React Hooks & Intermediate Patterns",
    question: "When is `useMemo` genuinely beneficial, and when is it unnecessary overhead?",
    answer:
      "`useMemo(() => compute(), [deps])` caches a calculation result between renders until dependencies change. Use it for genuinely expensive computations (filtering/sorting thousands of rows) or preserving referential equality for an object/array passed to a `React.memo` child or `useEffect` dependency. Avoid wrapping trivial operations (`a + b`) since dependency comparison itself has cost.",
    code: `const filteredUsers = useMemo(() => {
  return users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()));
}, [users, query]);`,
    language: "jsx",
    keyTakeaway: "Use `useMemo` for costly calculations or referential stability of memoized children/effects—not trivial primitives."
  },
  {
    id: "mern-medium-053",
    number: 53,
    topic: "React Hooks & Intermediate Patterns",
    question: "Why does `useCallback` alone NOT prevent a child component from re-rendering?",
    answer:
      "When a parent re-renders, React re-renders all child components by default regardless of whether props changed. `useCallback` only keeps the function's memory reference stable across parent renders; the child will *only* skip re-rendering if the child itself is wrapped in `React.memo` (and all other props are also referentially equal).",
    code: `const ExpensiveRow = React.memo(function ExpensiveRow({ item, onDelete }) {
  return <li onClick={() => onDelete(item.id)}>{item.name}</li>;
});

function List({ items, setItems }) {
  const handleDelete = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, [setItems]);

  return items.map((item) => <ExpensiveRow key={item.id} item={item} onDelete={handleDelete} />);
}`,
    language: "jsx",
    keyTakeaway: "`useCallback` only prevents child re-renders when paired with `React.memo` on the child and stable sibling props."
  },
  {
    id: "mern-medium-054",
    number: 54,
    topic: "React Hooks & Intermediate Patterns",
    question: "How do you prevent `useContext` from causing unnecessary re-renders across the entire component tree?",
    answer:
      "Every consumer of a Context re-renders whenever the `value` reference changes. To optimize: 1) memoize the context object with `useMemo`, 2) split fast-changing state (`AuthStateContext`) from stable dispatch/action callbacks (`AuthActionsContext`), and 3) keep Context scopes as low in the tree as possible instead of putting all app state into one global Provider.",
    code: `function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const value = useMemo(() => ({ user, setUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}`,
    language: "jsx",
    keyTakeaway: "Memoize Context `value` objects and split volatile state from stable actions to avoid widespread consumer re-renders."
  },
  {
    id: "mern-medium-055",
    number: 55,
    topic: "React Hooks & Intermediate Patterns",
    question: "When should you choose `useReducer` over `useState` in React?",
    answer:
      "Choose `useReducer` when state transitions are complex, multiple sub-values update together atomically (like async fetch `{ status, data, error }` or multi-step form wizards), or when you want pure, testable reducer logic decoupled from event handlers (`dispatch({ type: 'SUBMIT_SUCCESS', payload })`).",
    code: `function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START": return { ...state, loading: true, error: null };
    case "FETCH_OK": return { loading: false, data: action.payload, error: null };
    case "FETCH_ERR": return { loading: false, data: null, error: action.error };
    default: return state;
  }
}`,
    language: "jsx",
    keyTakeaway: "`useReducer` shines for multi-field coupled state transitions and clean, unit-testable state machines."
  },
  {
    id: "mern-medium-056",
    number: 56,
    topic: "React Hooks & Intermediate Patterns",
    question: "What are the Rules of Hooks, and how do custom hooks reuse stateful logic?",
    answer:
      "React relies on call order across renders to match hook state slots, so hooks must: 1) only be called at the top level (never inside loops, conditions, or nested callbacks), and 2) only be called from React function components or custom `use*` hooks. Custom hooks extract reusable stateful logic (like `useDebounce` or `useAuth`), giving each calling component its own isolated state.",
    code: `function useDebounce(value, delayMs = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);
  return debounced;
}`,
    language: "jsx",
    keyTakeaway: "Keep hooks unconditional at the top level so call order stays deterministic; custom `use*` hooks isolate state per consumer."
  },
  {
    id: "mern-medium-057",
    number: 57,
    topic: "React Hooks & Intermediate Patterns",
    question: "How does `useLayoutEffect` differ from `useEffect`, and when should you use it?",
    answer:
      "`useEffect` runs asynchronously *after* the browser paints the screen, keeping UI responsive. `useLayoutEffect` fires synchronously after DOM mutations but *before* browser paint, blocking paint until it completes. Use `useLayoutEffect` strictly when measuring DOM layout (`getBoundingClientRect()`) and adjusting scroll/tooltip positions to prevent visual flicker.",
    keyTakeaway: "Default to `useEffect`; use `useLayoutEffect` only to read DOM layout and adjust position before the browser paints."
  },
  {
    id: "mern-medium-058",
    number: 58,
    topic: "React Hooks & Intermediate Patterns",
    question: "What problem does `useId()` solve in React forms and SSR?",
    answer:
      "`useId()` generates a unique, deterministic string ID stable across both server-side rendering (SSR) and client hydration. Calling `Math.random()` during render causes hydration mismatches; `useId()` safely links `<label htmlFor={id}>` and `<input id={id} />` (or `aria-describedby`) across multiple instances of a component.",
    code: `function LabeledInput({ label, ...props }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "Use `useId()` for accessible `htmlFor`/`id` pairs instead of `Math.random()`, keeping SSR hydration deterministic."
  },
  {
    id: "mern-medium-059",
    number: 59,
    topic: "React Hooks & Intermediate Patterns",
    question: "What are React Error Boundaries, and what errors do they NOT catch?",
    answer:
      "Error Boundaries are components (implementing `static getDerivedStateFromError` and `componentDidCatch`, often consumed via `react-error-boundary`) that catch JavaScript errors during rendering, lifecycle methods, and child constructors to display fallback UI. They do NOT catch errors inside event handlers, asynchronous code (`setTimeout`/Promises), SSR, or the Error Boundary itself.",
    keyTakeaway: "Error Boundaries catch render-phase child errors; handle event-handler and async fetch errors with `try/catch` and state."
  },
  {
    id: "mern-medium-060",
    number: 60,
    topic: "React Hooks & Intermediate Patterns",
    question: "How does `createPortal` work in React, and how does event bubbling behave across a Portal?",
    answer:
      "`createPortal(children, domNode)` renders JSX into a different DOM container outside the parent's DOM hierarchy (such as `document.body` for modals, drawers, or tooltips to escape `overflow: hidden` or `z-index` stacking contexts). Crucially, React events inside a portal still bubble up the *React component tree* (not the DOM tree) to parent React handlers.",
    code: `import { createPortal } from "react-dom";

function Modal({ isOpen, children }) {
  if (!isOpen) return null;
  return createPortal(
    <div className="modal-backdrop">{children}</div>,
    document.body
  );
}`,
    language: "jsx",
    keyTakeaway: "Portals mount DOM nodes elsewhere (like `document.body`) while preserving React context and React-tree event bubbling."
  },
  {
    id: "mern-medium-061",
    number: 61,
    topic: "React Hooks & Intermediate Patterns",
    question: "How do optimistic UI updates work in a MERN app, and how do you handle failure?",
    answer:
      "In an optimistic update (e.g., liking a post or toggling a todo), React updates local state immediately before the `PATCH`/`POST` request finishes so the UI feels instant. Snapshot the previous state beforehand; if the Express API returns an error, roll back state to the snapshot and surface a toast/error message.",
    code: `async function toggleLike(postId) {
  const previous = posts;
  setPosts((curr) => curr.map((p) => (p.id === postId ? { ...p, liked: !p.liked } : p)));
  try {
    const res = await fetch(\`/api/posts/\${postId}/like\`, { method: "POST" });
    if (!res.ok) throw new Error("Failed to update like");
  } catch {
    setPosts(previous); // Rollback on failure
  }
}`,
    language: "jsx",
    keyTakeaway: "Optimistic UI updates state immediately for responsiveness while keeping a snapshot to roll back if the API fails."
  },
  {
    id: "mern-medium-062",
    number: 62,
    topic: "React Hooks & Intermediate Patterns",
    question: "How can changing a component's `key` prop reset all of its internal state cleanly?",
    answer:
      "When a component's `key` changes (e.g., `<ProfileEditor key={selectedUserId} userId={selectedUserId} />`), React treats it as a brand-new component instance—unmounting the old one and mounting a fresh one with reset `useState` values—eliminating error-prone `useEffect` reset logic.",
    keyTakeaway: "Pass a unique entity ID as `key` to reset child form/editor state cleanly without manual `useEffect` synchronization."
  },
  {
    id: "mern-medium-063",
    number: 63,
    topic: "React Hooks & Intermediate Patterns",
    question: "What causes a stale closure bug in `setInterval` or window event listeners inside `useEffect`, and how do you fix it?",
    answer:
      "An effect with `[]` dependencies captures the initial render's state variable in its closure. Subsequent ticks read that frozen initial value forever. Fix it by: 1) using functional state updates `setCount(c => c + 1)`, 2) including dependencies in the array, or 3) storing the latest callback/value in a `useRef`.",
    code: `useEffect(() => {
  const id = setInterval(() => {
    setSeconds((prev) => prev + 1); // Reads latest state, not stale closure
  }, 1000);
  return () => clearInterval(id);
}, []);`,
    language: "jsx",
    keyTakeaway: "Avoid stale closures in `[]` effects by using functional updaters `prev => ...` or syncing mutable values via `useRef`."
  },
  {
    id: "mern-medium-064",
    number: 64,
    topic: "React Hooks & Intermediate Patterns",
    question: "How does lazy state initialization work in `useState(() => ...)`?",
    answer:
      "Passing `useState(JSON.parse(localStorage.getItem('cart')))` executes `JSON.parse` on *every* render even though React ignores the initial value after mount. Passing an initializer *function* `useState(() => JSON.parse(...))` runs the function strictly once during the initial render.",
    code: `const [theme, setTheme] = useState(() => {
  return localStorage.getItem("theme") || "light";
});`,
    language: "jsx",
    keyTakeaway: "Pass a callback `useState(() => computeInit())` when reading `localStorage` or parsing heavy defaults so it runs only on mount."
  },
  {
    id: "mern-medium-065",
    number: 65,
    topic: "React Hooks & Intermediate Patterns",
    question: "What is `useSyncExternalStore`, and when is it better than `useEffect` + `useState`?",
    answer:
      "`useSyncExternalStore(subscribe, getSnapshot)` is React's built-in hook for safely subscribing to non-React external stores (like `window.matchMedia`, `navigator.onLine`, `localStorage` events, or Redux/Zustand internals). Unlike `useEffect`, it guarantees tear-free synchronous reads during concurrent rendering.",
    keyTakeaway: "Use `useSyncExternalStore` to subscribe to browser APIs or external stores safely without tearing in concurrent renders."
  },
  {
    id: "mern-medium-066",
    number: 66,
    topic: "React Hooks & Intermediate Patterns",
    question: "How do protected routes work in React Router with `<Outlet />` and `<Navigate />`?",
    answer:
      "Create a layout wrapper route component that reads auth state (and shows a spinner while auth status is resolving). If unauthenticated, render `<Navigate to='/login' replace state={{ from: location }} />`; if authenticated, render `<Outlet />` to display the matched child route.",
    code: `function ProtectedRoute({ user, loading }) {
  const location = useLocation();
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}`,
    language: "jsx",
    keyTakeaway: "Guard private React Router branches with a wrapper returning `<Outlet />` or `<Navigate replace />` once auth finishes loading."
  },
  {
    id: "mern-medium-067",
    number: 67,
    topic: "React Hooks & Intermediate Patterns",
    question: "Why do production React apps often replace raw `useEffect` fetching with TanStack Query (React Query) or SWR?",
    answer:
      "Raw `useEffect` fetching lacks response caching, request deduplication across components, background revalidation, stale-while-revalidate UX, automatic retry backoff, and mutation invalidation. Libraries like TanStack Query treat server state as a synchronized cache rather than manual local component state.",
    keyTakeaway: "TanStack Query/SWR automate caching, deduplication, race-condition handling, and cache invalidation for server state."
  },
  {
    id: "mern-medium-068",
    number: 68,
    topic: "React Hooks & Intermediate Patterns",
    question: "How do you prevent race conditions when a user types quickly into a search input triggering API calls?",
    answer:
      "Combine debouncing with an `AbortController` (or an `ignore` boolean flag) inside `useEffect`'s cleanup. Whenever the search query changes, the cleanup aborts the previous in-flight `fetch` request so a slower older response can never overwrite newer search results.",
    code: `useEffect(() => {
  if (!debouncedQuery) return;
  const controller = new AbortController();

  fetch(\`/api/search?q=\${encodeURIComponent(debouncedQuery)}\`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setResults)
    .catch((e) => { if (e.name !== "AbortError") setError(e.message); });

  return () => controller.abort();
}, [debouncedQuery]);`,
    language: "jsx",
    keyTakeaway: "Aborting stale in-flight requests in `useEffect` cleanup prevents out-of-order responses from corrupting UI state."
  },
  {
    id: "mern-medium-069",
    number: 69,
    topic: "React Hooks & Intermediate Patterns",
    question: "What is 'state colocation' (pushing state down), and how does it improve React performance without `React.memo`?",
    answer:
      "Keeping state as close as possible to the components that actually use it means updates only re-render that small subtree rather than a huge parent page. Similarly, passing heavy static children via `{children}` lets a stateful wrapper re-render without re-rendering the passed `children` elements.",
    keyTakeaway: "Colocate state inside leaf components and lift static JSX as `children` before reaching for `useMemo`/`React.memo`."
  },
  {
    id: "mern-medium-070",
    number: 70,
    topic: "React Hooks & Intermediate Patterns",
    question: "When would you use `flushSync` in React, and why should it be rare?",
    answer:
      "`flushSync(() => setState(...))` from `react-dom` forces React to flush pending state updates and update the DOM synchronously immediately, bypassing automatic batching. It's an escape hatch for rare cases like scrolling to a newly added DOM element immediately after state update or integrating third-party imperative libraries.",
    keyTakeaway: "`flushSync` forces immediate synchronous DOM updates outside batching; reserve it strictly for urgent DOM synchronization."
  },
  {
    id: "mern-medium-071",
    number: 71,
    topic: "React Hooks & Intermediate Patterns",
    question: "What happens if a React component has inconsistent hook counts across renders (e.g., an early `return` before `useEffect`)?",
    answer:
      "React stores hook states in a linked list indexed by call order. Returning early before a hook means fewer hooks run on some renders, shifting all subsequent hook indices and causing runtime crashes (`Rendered fewer hooks than expected`). Always place all hooks above any conditional early `return`.",
    keyTakeaway: "Place all hook calls unconditionally above early `return` statements so hook call order never shifts."
  },
  {
    id: "mern-medium-072",
    number: 72,
    topic: "React Hooks & Intermediate Patterns",
    question: "How do `FormData` and uncontrolled forms simplify large forms in modern React?",
    answer:
      "Instead of managing dozens of `useState` fields and `onChange` handlers that re-render on every keystroke, reading `new FormData(e.currentTarget)` inside `onSubmit` (and `Object.fromEntries(formData)`) extracts all named inputs at once cleanly—and aligns directly with React 19 Form Actions.",
    code: `function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.currentTarget));
    console.log(payload);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input name="subject" required />
      <textarea name="message" required />
      <button type="submit">Send</button>
    </form>
  );
}`,
    language: "jsx",
    keyTakeaway: "`new FormData(e.currentTarget)` collects named form values on submit without per-keystroke state re-renders."
  },
  {
    id: "mern-medium-073",
    number: 73,
    topic: "React Hooks & Intermediate Patterns",
    question: "Why shouldn't you spread arbitrary unknown props onto DOM elements (`<div {...props} />`) blindly?",
    answer:
      "Spreading component-specific custom props (like `isLoading` or `variant`) onto native HTML elements triggers React warnings about unrecognized DOM attributes and can accidentally overwrite sensitive attributes or event handlers. Destructure custom props first and forward only `...rest` DOM props.",
    keyTakeaway: "Extract custom component props via destructuring before spreading `...rest` onto underlying DOM nodes."
  },
  {
    id: "mern-medium-074",
    number: 74,
    topic: "React Hooks & Intermediate Patterns",
    question: "How do you safely read `window` or `localStorage` in React components that might also run in SSR (like Next.js)?",
    answer:
      "Browser globals like `window` and `localStorage` throw `ReferenceError` during server rendering. Either access them inside `useEffect` (which only runs on the client after mount) or guard with `typeof window !== 'undefined'`.",
    keyTakeaway: "Access `window` and `localStorage` inside `useEffect` or guard with `typeof window !== 'undefined'` to stay SSR-safe."
  },
  {
    id: "mern-medium-075",
    number: 75,
    topic: "React Hooks & Intermediate Patterns",
    question: "What is the purpose of `useEffect` vs event handlers for triggering side effects in React?",
    answer:
      "Side effects triggered by a specific user interaction (like submitting a form, clicking 'Buy', or logging out) belong directly in **event handlers**. `useEffect` should be reserved for synchronizing a component with an external system (subscriptions, timers, DOM APIs, or data fetching tied to mounted state/props).",
    keyTakeaway: "Put user-triggered actions in event handlers; reserve `useEffect` for synchronizing with external systems."
  },
  {
    id: "mern-medium-076",
    number: 76,
    topic: "Node.js Async & Streams",
    question: "How does Node's `EventEmitter` work, and why is an unhandled `'error'` event dangerous?",
    answer:
      "`EventEmitter` implements the observer pattern via `.on(event, fn)`, `.once(event, fn)`, `.off(event, fn)`, and `.emit(event, ...args)`. Crucially, `'error'` is a special event in Node: if an emitter emits `'error'` with no registered `'error'` listener, Node throws the error and crashes the entire process.",
    code: `import { EventEmitter } from "node:events";

const bus = new EventEmitter();
bus.on("error", (err) => console.error("Handled emitter error:", err.message));
bus.on("order:created", (order) => console.log("Send receipt for", order.id));
bus.emit("order:created", { id: "ord_1" });`,
    language: "javascript",
    keyTakeaway: "Always attach an `'error'` listener to `EventEmitter` instances (and streams) or emitted errors will crash the Node process."
  },
  {
    id: "mern-medium-077",
    number: 77,
    topic: "Node.js Async & Streams",
    question: "Why should you use `stream.pipeline()` instead of `readable.pipe(writable)` in Node.js?",
    answer:
      "`readable.pipe(writable)` does NOT automatically forward errors or destroy upstream/downstream streams when one side fails or a client disconnects—causing silent file descriptor and memory leaks. `stream.pipeline()` (especially the promise version from `node:stream/promises`) propagates errors, cleans up all streams, and works cleanly with `async/await`.",
    code: `import fs from "node:fs";
import zlib from "node:zlib";
import { pipeline } from "node:stream/promises";

await pipeline(
  fs.createReadStream("large-export.csv"),
  zlib.createGzip(),
  fs.createWriteStream("large-export.csv.gz")
);`,
    language: "javascript",
    keyTakeaway: "Prefer `stream/promises` `pipeline()` over `.pipe()` to guarantee error propagation and automatic stream cleanup."
  },
  {
    id: "mern-medium-078",
    number: 78,
    topic: "Node.js Async & Streams",
    question: "What is the difference between `Buffer.alloc(size)` and `Buffer.allocUnsafe(size)`?",
    answer:
      "`Buffer.alloc(size)` allocates memory and zero-fills every byte, preventing leftover heap data from leaking, at a slight initialization cost. `Buffer.allocUnsafe(size)` skips zero-filling—making it faster—but the buffer may contain stale sensitive memory (tokens, passwords) until overwritten.",
    keyTakeaway: "Default to `Buffer.alloc()` for safety; use `Buffer.allocUnsafe()` only when immediately overwriting every byte."
  },
  {
    id: "mern-medium-079",
    number: 79,
    topic: "Node.js Async & Streams",
    question: "How do `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, and `Promise.any()` differ?",
    answer:
      "`Promise.all()` runs tasks concurrently and rejects immediately if *any* rejects (fail-fast). `Promise.allSettled()` waits for *all* promises to finish and returns `{ status: 'fulfilled'|'rejected', value|reason }`. `Promise.race()` settles with the first promise to settle (resolve OR reject). `Promise.any()` resolves with the first *fulfilled* promise, rejecting with `AggregateError` only if all reject.",
    code: `const [userRes, ordersRes] = await Promise.allSettled([
  User.findById(id).lean(),
  Order.find({ userId: id }).lean()
]);`,
    language: "javascript",
    keyTakeaway: "Use `Promise.all` when all results are required, `Promise.allSettled` for partial resilience, `race` for timeouts, and `any` for first success."
  },
  {
    id: "mern-medium-080",
    number: 80,
    topic: "Node.js Async & Streams",
    question: "How do `process.nextTick()`, `queueMicrotask()`, `setTimeout(..., 0)`, and `setImmediate()` execute in Node's event loop?",
    answer:
      "After each synchronous execution turn and between event loop phases, Node drains the **nextTick queue** first (`process.nextTick`), then the **Promise/microtask queue** (`queueMicrotask`, `.then`). Macrotasks run in event loop phases: `setTimeout(..., 0)` runs in the **Timers** phase while `setImmediate()` runs in the **Check** phase (after Poll). Inside an I/O callback, `setImmediate()` always runs before `setTimeout(..., 0)`.",
    keyTakeaway: "Priority order: synchronous code -> `process.nextTick` -> microtasks (`Promise`) -> event loop macrotasks (`setImmediate` after I/O)."
  },
  {
    id: "mern-medium-081",
    number: 81,
    topic: "Node.js Async & Streams",
    question: "How do `child_process.spawn()`, `exec()`, and `fork()` differ in Node.js?",
    answer:
      "`exec(cmd)` spawns a shell and buffers the entire stdout/stderr in memory (risking `maxBuffer` overflow on large outputs). `spawn(cmd, args)` streams stdout/stderr directly without a shell by default—safer against shell injection and ideal for large output. `fork(modulePath)` is a specialized `spawn` for Node scripts that opens an IPC channel (`process.send`) between parent and child.",
    keyTakeaway: "Use `spawn()` for streaming/untrusted inputs (no shell), `exec()` for short shell commands, and `fork()` for Node-to-Node IPC."
  },
  {
    id: "mern-medium-082",
    number: 82,
    topic: "Node.js Async & Streams",
    question: "How does `AsyncLocalStorage` help trace Express requests across async database calls without passing `req` everywhere?",
    answer:
      "`AsyncLocalStorage` (from `node:async_hooks`) stores per-request context (like `requestId` and `userId`) bound to the asynchronous execution chain initiated by `als.run(store, next)` in middleware. Any logger or deep service function called inside `await` chains can read `als.getStore()` without passing `req` through every function parameter.",
    code: `import { AsyncLocalStorage } from "node:async_hooks";

export const reqContext = new AsyncLocalStorage();

app.use((req, _res, next) => {
  reqContext.run({ requestId: crypto.randomUUID() }, next);
});`,
    language: "javascript",
    keyTakeaway: "`AsyncLocalStorage` propagates request-scoped metadata (like trace IDs) transparently across async/await boundaries."
  },
  {
    id: "mern-medium-083",
    number: 83,
    topic: "Node.js Async & Streams",
    question: "How do you convert a legacy Node callback API into a Promise cleanly?",
    answer:
      "Use `util.promisify(fn)` for functions following Node's error-first `(err, result)` callback convention (or wrap custom non-standard callbacks in `new Promise((resolve, reject) => ...)`). Modern Node built-ins (`fs/promises`, `timers/promises`, `stream/promises`) already ship promise-first APIs.",
    keyTakeaway: "Use native `*/promises` modules first, and `util.promisify()` for legacy `(err, res)` callback libraries."
  },
  {
    id: "mern-medium-084",
    number: 84,
    topic: "Node.js Async & Streams",
    question: "What are the advantages of Node's built-in `fetch()` (powered by Undici) and setting timeouts with `AbortSignal.timeout()`?",
    answer:
      "Node 18+ includes a native WHATWG `fetch()` implementation powered by `undici`, avoiding third-party dependencies like `node-fetch` and reusing HTTP keep-alive connections efficiently. Pairing it with `AbortSignal.timeout(5000)` prevents downstream microservice calls from hanging indefinitely.",
    code: `const res = await fetch("https://api.service.internal/rates", {
  signal: AbortSignal.timeout(5000)
});`,
    language: "javascript",
    keyTakeaway: "Node's native `fetch()` with `AbortSignal.timeout()` provides clean, dependency-free outbound HTTP calls with timeouts."
  },
  {
    id: "mern-medium-085",
    number: 85,
    topic: "Auth, Security & Pagination",
    question: "What are the three parts of a JWT, and is a standard JWT encrypted?",
    answer:
      "A JWT (`header.payload.signature`) consists of three Base64URL-encoded segments separated by dots: Header (algorithm `HS256`/`RS256` & type), Payload (claims like `sub`, `role`, `exp`), and Signature (cryptographic proof of integrity). Standard JWS tokens are **signed, NOT encrypted**—anyone can decode the Base64URL payload, so never put passwords or secrets inside a JWT.",
    keyTakeaway: "JWTs are Base64URL-encoded and signed for tamper detection—never encrypted—so never store sensitive secrets in claims."
  },
  {
    id: "mern-medium-086",
    number: 86,
    topic: "Auth, Security & Pagination",
    question: "How do `HS256` and `RS256` differ for signing and verifying JWTs?",
    answer:
      "`HS256` (HMAC-SHA256) is symmetric: the same shared secret signs and verifies tokens—simple for a single Express monolith. `RS256` (RSA-SHA256) is asymmetric: the auth server signs with a **private key**, while any microservice or gateway verifies using the **public key** without ever possessing the signing secret.",
    keyTakeaway: "Use `HS256` for single-service auth and `RS256` when multiple services need to verify tokens without holding the signing key."
  },
  {
    id: "mern-medium-087",
    number: 87,
    topic: "Auth, Security & Pagination",
    question: "What are the security trade-offs between storing JWTs in `httpOnly` cookies vs `localStorage`?",
    answer:
      "`localStorage` is accessible to any JavaScript running on the page, making tokens vulnerable to **XSS** (malicious scripts or compromised npm dependencies). `httpOnly` cookies cannot be read by `document.cookie`, shielding tokens from XSS theft, though browsers attach cookies automatically on cross-site requests—requiring `SameSite=Lax`/`Strict` (and/or CSRF tokens) to defend against **CSRF**.",
    code: `res.cookie("accessToken", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 15 * 60 * 1000
});`,
    language: "javascript",
    keyTakeaway: "`httpOnly; Secure; SameSite` cookies protect JWTs from JavaScript XSS theft, paired with `SameSite`/CSRF defenses."
  },
  {
    id: "mern-medium-088",
    number: 88,
    topic: "Auth, Security & Pagination",
    question: "What do the `SameSite` cookie options (`Strict`, `Lax`, `None`) mean?",
    answer:
      "`SameSite=Strict` blocks the cookie on all cross-site requests (even clicking an external link to your app). `SameSite=Lax` (modern browser default) withholds the cookie on cross-site `POST`/XHR/iframe requests while sending it on top-level `GET` link navigations. `SameSite=None` sends cookies on all cross-site requests and **requires** the `Secure` (HTTPS) flag.",
    keyTakeaway: "Use `SameSite=Lax` for same-site apps; cross-domain frontend/API deployments require `SameSite=None; Secure` plus CSRF protection."
  },
  {
    id: "mern-medium-089",
    number: 89,
    topic: "Auth, Security & Pagination",
    question: "Why must passwords be hashed with `bcrypt` or `argon2` instead of `SHA-256`?",
    answer:
      "`SHA-256` is designed to be blazingly fast (billions of hashes/sec on GPUs) and lacks built-in salting, making rainbow-table and brute-force attacks trivial. `bcrypt` and `argon2` are intentionally slow, memory/CPU-tunable password hashing functions with automatic unique per-user salts (`saltRounds = 12` or Argon2id).",
    keyTakeaway: "Never use fast digests like SHA-256 for passwords; use adaptive salted algorithms like `argon2` or `bcrypt`."
  },
  {
    id: "mern-medium-090",
    number: 90,
    topic: "Auth, Security & Pagination",
    question: "How do you implement Role-Based Access Control (RBAC) middleware in Express?",
    answer:
      "Run authentication middleware first to verify the JWT and attach `req.user` (`{ id, role }`). Then compose a higher-order authorization middleware `requireRole(...allowedRoles)` that checks `allowedRoles.includes(req.user.role)` and returns `403 Forbidden` (not `401`) if the user lacks permission.",
    code: `export const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: "Authentication required" });
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ error: "Insufficient permissions" });
  }
  return next();
};

// router.delete("/users/:id", requireAuth, requireRole("admin"), deleteUser);`,
    language: "javascript",
    keyTakeaway: "Return `401` when unauthenticated and `403 Forbidden` when authenticated without the required role."
  },
  {
    id: "mern-medium-091",
    number: 91,
    topic: "Auth, Security & Pagination",
    question: "How do offset pagination (`skip`/`limit`) and cursor-based pagination compare in MongoDB + React?",
    answer:
      "Offset pagination (`skip((page - 1) * limit).limit(limit)`) supports jumping to arbitrary page numbers (`Page 5`), but degrades to O(N) on deep offsets and drifts/duplicates items when new rows are inserted mid-scroll. Cursor pagination (`{ _id: { $lt: lastSeenId } }`, sorted descending, `limit(pageSize + 1)`) stays O(log N) with an index and eliminates duplicates in infinite feeds.",
    code: `const limit = 20;
const filter = cursor ? { _id: { $lt: new ObjectId(cursor) } } : {};
const rows = await Post.find(filter).sort({ _id: -1 }).limit(limit + 1).lean();

const hasNextPage = rows.length > limit;
const items = hasNextPage ? rows.slice(0, limit) : rows;
const nextCursor = hasNextPage ? items[items.length - 1]._id : null;`,
    language: "javascript",
    keyTakeaway: "Use offset pagination for numbered admin tables and cursor pagination (`limit + 1`) for fast, duplicate-free infinite feeds."
  },
  {
    id: "mern-medium-092",
    number: 92,
    topic: "Auth, Security & Pagination",
    question: "Why should you use `crypto.timingSafeEqual()` when comparing API keys or HMAC signatures?",
    answer:
      "Standard `===` string comparison returns `false` on the very first mismatched character. Attackers can measure microsecond timing differences over many requests to guess secrets byte-by-byte (timing side-channel attack). `crypto.timingSafeEqual(bufA, bufB)` always compares in constant time (verify equal buffer lengths first).",
    code: `import crypto from "node:crypto";

function safeCompare(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}`,
    language: "javascript",
    keyTakeaway: "Use `crypto.timingSafeEqual()` on equal-length buffers to prevent timing side-channel leaks when verifying tokens or HMACs."
  },
  {
    id: "mern-medium-093",
    number: 93,
    topic: "Auth, Security & Pagination",
    question: "How should you design a secure password reset token flow in MERN?",
    answer:
      "Generate a cryptographically random raw token (`crypto.randomBytes(32).toString('hex')`), email the raw token link to the user, and store ONLY its **SHA-256 hash** and an expiration timestamp (`resetExpiresAt`) in MongoDB. When the user submits the token, hash the incoming token and match `{ resetTokenHash, resetExpiresAt: { $gt: new Date() } }`, then clear the fields immediately after resetting.",
    keyTakeaway: "Store only hashed reset tokens with short expirations in MongoDB so even a database read leak cannot hijack accounts."
  },
  {
    id: "mern-medium-094",
    number: 94,
    topic: "Auth, Security & Pagination",
    question: "How do WebSockets (`ws` / `Socket.io`), SSE, and HTTP polling compare for real-time MERN features?",
    answer:
      "HTTP polling repeatedly hits Express on a timer—simple but wasteful. SSE works over standard HTTP for one-way server-to-client feeds (notifications, live logs, AI token streaming) with automatic reconnects. WebSockets (`ws`/`Socket.io`) establish a full-duplex persistent TCP connection needed for bidirectional low-latency apps (chat, collaborative cursors, multiplayer games).",
    keyTakeaway: "Choose SSE for lightweight server->client streams and WebSockets when low-latency bidirectional messaging is needed."
  },
  {
    id: "mern-medium-095",
    number: 95,
    topic: "Auth, Security & Pagination",
    question: "Why should an Express server validate all required `process.env` variables at startup?",
    answer:
      "Missing `JWT_SECRET` or `MONGODB_URI` might otherwise stay undetected until a specific route executes at runtime—or silently sign JWTs with `undefined`! Validate `process.env` against a Zod schema right at entrypoint startup so misconfigured deployments fail fast with clear error messages.",
    code: `import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(5000),
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(32)
});

export const env = envSchema.parse(process.env);`,
    language: "javascript",
    keyTakeaway: "Fail fast at boot by parsing `process.env` through a strict schema so missing secrets never surface lazily in production."
  },
  {
    id: "mern-medium-096",
    number: 96,
    topic: "Auth, Security & Pagination",
    question: "How should dates and timezones flow across React, Express, and MongoDB?",
    answer:
      "Always store and transmit timestamps in **UTC** (ISO 8601 strings like `2026-04-10T14:30:00.000Z` in JSON and native BSON `Date` in MongoDB). Only format dates into the user's local timezone at the very edge inside React (`Intl.DateTimeFormat`) so server timezone differences never corrupt date math.",
    keyTakeaway: "Store and transport UTC timestamps end-to-end; convert to local timezone exclusively when rendering in React."
  },
  {
    id: "mern-medium-097",
    number: 97,
    topic: "Auth, Security & Pagination",
    question: "What is the presigned URL pattern for file uploads in MERN, and why is it preferred over uploading through Express?",
    answer:
      "Instead of streaming gigabytes of images/videos through Node/Express memory or bandwidth, Express authenticates the user and requests a short-lived presigned `PUT`/`POST` URL from S3/R2/Cloudinary. React uploads the file *directly* to object storage using that URL, then notifies Express of the stored object key.",
    keyTakeaway: "Presigned URLs offload heavy binary upload bandwidth and memory completely off Express onto object storage."
  },
  {
    id: "mern-medium-098",
    number: 98,
    topic: "Auth, Security & Pagination",
    question: "Why is setting `Cache-Control` headers important for authenticated Express API responses?",
    answer:
      "Private user data (`GET /api/me`, billing, messages) should return `Cache-Control: private, no-store` so shared CDNs, corporate proxies, or browser back-forward caches never store or serve one user's sensitive JSON response to another.",
    keyTakeaway: "Send `Cache-Control: no-store` on sensitive user endpoints so proxies and browsers never cache private payloads."
  },
  {
    id: "mern-medium-099",
    number: 99,
    topic: "Auth, Security & Pagination",
    question: "How do you prevent enumeration attacks on login and forgot-password endpoints?",
    answer:
      "Return generic, identical responses and consistent timing regardless of whether an email exists—e.g., `'Invalid email or password'` on login (not `'Email not found'`) and `'If an account exists, a reset link has been sent'` on forgot-password. Pair with per-IP and per-account rate limiting.",
    keyTakeaway: "Use uniform error/success messages and rate limits on auth endpoints so attackers cannot enumerate registered emails."
  },
  {
    id: "mern-medium-100",
    number: 100,
    topic: "Auth, Security & Pagination",
    question: "How do `JWT` verification options like `algorithms`, `issuer`, and `audience` prevent token confusion attacks?",
    answer:
      "Always explicitly specify `algorithms: ['HS256']` (or `['RS256']`) in `jwt.verify()` so attackers cannot exploit legacy `alg: 'none'` or symmetric-key-as-RSA-public-key confusion attacks. Validating `issuer` (`iss`) and `audience` (`aud`) ensures tokens issued for another app/environment cannot be replayed against yours.",
    code: `const payload = jwt.verify(token, process.env.JWT_SECRET, {
  algorithms: ["HS256"],
  issuer: "prepgram-api",
  audience: "prepgram-web"
});`,
    language: "javascript",
    keyTakeaway: "Pin allowed `algorithms`, `issuer`, and `audience` inside `jwt.verify()` to prevent algorithm-confusion and cross-app replay attacks."
  },
  {
    id: "mern-medium-101",
    number: 101,
    topic: "Auth, Security & Pagination",
    question: "How do you handle `unhandledRejection` and `uncaughtException` safely in Node.js?",
    answer:
      "Log the fatal error immediately, attempt an orderly shutdown (close HTTP server & MongoDB connection with a short timeout), and exit with `process.exit(1)` so a process manager (PM2, Docker, Kubernetes) restarts a clean process. Never blindly ignore `uncaughtException` and continue serving traffic with potentially corrupted state.",
    keyTakeaway: "On `uncaughtException`, log, gracefully close within a deadline, and `process.exit(1)` rather than continuing in corrupted memory."
  },
  {
    id: "mern-medium-102",
    number: 102,
    topic: "Auth, Security & Pagination",
    question: "What is BOLA / IDOR (Broken Object Level Authorization), and how do you prevent it in Express + Mongoose?",
    answer:
      "IDOR occurs when an authenticated user accesses or modifies another user's resource simply by changing `:id` in `/api/invoices/66f...`. Prevent it by scoping every query to the authenticated owner (`Invoice.findOne({ _id: req.params.id, ownerId: req.user.id })`) rather than `findById(req.params.id)` alone.",
    code: `// Safe: scopes lookup by both resource ID and authenticated owner
const note = await Note.findOneAndDelete({
  _id: req.params.id,
  author: req.user.id
});
if (!note) return res.status(404).json({ error: "Note not found" });`,
    language: "javascript",
    keyTakeaway: "Always include ownership (`owner: req.user.id`) inside database queries for user-owned resources to block IDOR."
  },
  {
    id: "mern-medium-103",
    number: 103,
    topic: "Auth, Security & Pagination",
    question: "Why should you use `mongoose.Types.ObjectId` checks alongside validation before querying MongoDB?",
    answer:
      "Passing an invalid ID format to `findById('not-an-id')` throws a Mongoose `CastError` unnecessarily before even reaching MongoDB. Validating `:id` route parameters up front via middleware (`mongoose.isValidObjectId(req.params.id)`) immediately rejects malformed IDs with `400 Bad Request`.",
    keyTakeaway: "Validate `:id` params early with `mongoose.isValidObjectId()` to reject malformed requests cleanly with `400`."
  },
  {
    id: "mern-medium-104",
    number: 104,
    topic: "Auth, Security & Pagination",
    question: "How does `npm audit` and lockfile integrity (`npm ci`) fit into MERN supply-chain security?",
    answer:
      "`npm audit` scans `package-lock.json` against known CVE advisories in transitive dependencies, while `npm ci` verifies SHA-512 integrity hashes in the lockfile during CI builds and prevents rogue dependency drift. Combine this with Dependabot/Renovate and pinning critical GitHub Actions.",
    keyTakeaway: "Pair `npm ci` lockfile integrity checks with automated `npm audit` / dependency updates to catch vulnerable packages early."
  },
  {
    id: "mern-medium-105",
    number: 105,
    topic: "Auth, Security & Pagination",
    question: "What makes a consistent REST error & response structure beneficial for React frontends?",
    answer:
      "Standardizing API responses—such as `{ data, meta: { nextCursor, total } }` for collections and `{ error: { code, message, details } }` for failures—lets your React `fetch`/Axios client write one shared error parser and response interceptor instead of custom-handling inconsistent shapes per endpoint.",
    keyTakeaway: "Consistent success and error JSON envelopes simplify client-side error handling, pagination, and TypeScript/Zod typing."
  },
  {
    id: "mern-medium-106",
    number: 106,
    topic: "Coding Challenges",
    question: "Coding Challenge: Implement a clean LRU Cache with O(1) `get` and `put` in JavaScript.",
    answer: "JavaScript's built-in `Map` preserves insertion order! Deleting an existing key and re-inserting it moves it to the most-recently-used end in O(1) time. When capacity is exceeded, evict the oldest key via `this.cache.keys().next().value`.",
    code: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  get(key) {
    if (!this.cache.has(key)) return -1;
    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }
  put(key, val) {
    if (this.cache.has(key)) this.cache.delete(key);
    else if (this.cache.size >= this.capacity) {
      this.cache.delete(this.cache.keys().next().value);
    }
    this.cache.set(key, val);
  }
}`,
    language: "javascript",
    keyTakeaway: "`Map` insertion-order semantics give a clean O(1) LRU cache without manually coding a doubly linked list."
  },
  {
    id: "mern-medium-107",
    number: 107,
    topic: "Coding Challenges",
    question: "Coding Challenge: Find the maximum sum of a contiguous subarray (Kadane's Algorithm).",
    answer: "Track `currentSum` (best subarray ending at index `i`: either extend `currentSum + nums[i]` or restart at `nums[i]`) and `maxSum` seen overall. Runs in O(n) time and O(1) space.",
    code: `function maxSubarraySum(nums) {
  let maxSum = nums[0];
  let currentSum = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
}`,
    language: "javascript",
    keyTakeaway: "Kadane's algorithm decides at each element whether to extend the running subarray or start fresh in O(n) time."
  },
  {
    id: "mern-medium-108",
    number: 108,
    topic: "Coding Challenges",
    question: "Coding Challenge: Merge two sorted arrays into one sorted array in O(n + m) time.",
    answer: "Use a two-pointer scan (`i` for `arr1`, `j` for `arr2`), pushing the smaller current element at each step, then append any remaining tail elements.",
    code: `function mergeSortedArrays(arr1, arr2) {
  const result = [];
  let i = 0, j = 0;
  while (i < arr1.length && j < arr2.length) {
    result.push(arr1[i] < arr2[j] ? arr1[i++] : arr2[j++]);
  }
  return result.concat(arr1.slice(i), arr2.slice(j));
}`,
    language: "javascript",
    keyTakeaway: "Two-pointer merging avoids an O((n+m) log(n+m)) re-sort."
  },
  {
    id: "mern-medium-109",
    number: 109,
    topic: "Coding Challenges",
    question: "Coding Challenge: Flatten a deeply nested object into dot-notated keys.",
    answer: "Recursively walk object keys: if `obj[key]` is a plain non-null object (and not an Array if treating arrays as leaves), recurse with `parentKey + key + '.'`; otherwise assign `result[parentKey + key] = obj[key]`.",
    code: `function flattenObject(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? \`\${prefix}.\${k}\` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      flattenObject(v, key, out);
    } else {
      out[key] = v;
    }
  }
  return out;
}`,
    language: "javascript",
    keyTakeaway: "Guard `v !== null` and `!Array.isArray(v)` when recursively flattening nested JSON objects."
  },
  {
    id: "mern-medium-110",
    number: 110,
    topic: "Coding Challenges",
    question: "Coding Challenge: Check if a string is a palindrome or if two strings are anagrams (ignoring punctuation/case).",
    answer: "Normalize strings with `.toLowerCase().replace(/[^a-z0-9]/g, '')`. For palindromes, compare characters with two inward pointers (`left` & `right`) in O(1) space; for anagrams, count character frequencies in a hash map in O(n) time (faster than sorting).",
    code: `function isPalindrome(str) {
  const s = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  for (let l = 0, r = s.length - 1; l < r; l++, r--) {
    if (s[l] !== s[r]) return false;
  }
  return true;
}`,
    language: "javascript",
    keyTakeaway: "Two pointers check palindromes in O(1) space; frequency maps check anagrams in O(n) time."
  },
  {
    id: "mern-medium-111",
    number: 111,
    topic: "Coding Challenges",
    question: "Coding Challenge: Find the unique intersection of two arrays and compute the Nth Fibonacci number iteratively.",
    answer: "Put `arr1` in a `Set` and filter `arr2` into a `Set` for O(n + m) intersection. For Fibonacci, track the last two values iteratively in O(n) time and O(1) space instead of exponential O(2^n) naive recursion.",
    code: `const intersection = (a, b) => {
  const setA = new Set(a);
  return [...new Set(b.filter((x) => setA.has(x)))];
};

function fib(n) {
  if (n <= 1) return n;
  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr];
  return curr;
}`,
    language: "javascript",
    keyTakeaway: "Use `Set` for O(1) membership lookups and iterative state variables to compute Fibonacci in O(n) time."
  },
  {
    id: "mern-medium-112",
    number: 112,
    topic: "Coding Challenges",
    question: "Coding Challenge: Reverse a string (handling Unicode cleanly) and compute factorial.",
    answer: "Using `[...str].reverse().join('')` handles multi-byte Unicode surrogate pairs (like emojis) safely compared to `str.split('')`. Factorial can be written iteratively to avoid call-stack overflow on large inputs.",
    code: `const reverseUnicode = (str) => [...str].reverse().join("");

function factorial(n) {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}`,
    language: "javascript",
    keyTakeaway: "Prefer `[...str]` over `str.split('')` so Unicode surrogate pairs are not split apart."
  },
  {
    id: "mern-medium-113",
    number: 113,
    topic: "Mongoose & MongoDB Modeling",
    question: "What is BSON in MongoDB, and why does MongoDB use it instead of plain JSON?",
    answer: "BSON (Binary JSON) is MongoDB's binary-encoded serialization format. Unlike text JSON, BSON encodes length prefixes for fast field scanning/traversal without parsing the entire document and supports rich native types such as `ObjectId`, `Date`, `Decimal128`, `Int64`, and raw `BinData`.",
    language: "json",
    keyTakeaway: "BSON enables fast binary traversal and native types (`ObjectId`, `Date`, `Decimal128`) beyond standard JSON."
  },
  {
    id: "mern-medium-114",
    number: 114,
    topic: "Mongoose & MongoDB Modeling",
    question: "What is GridFS in MongoDB, and when should you use it vs object storage (S3)?",
    answer: "MongoDB caps single BSON documents at 16 MB. **GridFS** (`GridFSBucket`) splits files larger than 16 MB into 255 KB chunks stored across `fs.chunks` and `fs.files` collections so you can stream chunks or seek ranges. In production web apps, S3/R2 + CDN is usually cheaper and faster for user media, while GridFS fits self-contained deployments needing transactional/DB-backed binary files.",
    code: `const bucket = new GridFSBucket(db, { bucketName: "uploads" });
fs.createReadStream("video.mp4").pipe(bucket.openUploadStream("video.mp4"));`,
    language: "javascript",
    keyTakeaway: "GridFS chunks files exceeding the 16 MB BSON limit into `fs.files` + `fs.chunks` for streaming inside MongoDB."
  },
  {
    id: "mern-medium-115",
    number: 115,
    topic: "MongoDB Queries & Indexing",
    question: "How do geospatial queries (`2dsphere`, `$geoNear`, `$geoWithin`) work in MongoDB?",
    answer: "Store GeoJSON points (`{ type: 'Point', coordinates: [lng, lat] }`—note longitude first!), create a `2dsphere` index, and query nearby locations with `$near` or the `$geoNear` aggregation stage (must be the first stage) or polygons with `$geoWithin`.",
    code: `db.places.createIndex({ location: "2dsphere" });
db.places.aggregate([
  {
    $geoNear: {
      near: { type: "Point", coordinates: [-73.9667, 40.78] },
      distanceField: "distMeters",
      maxDistance: 2000,
      spherical: true
    }
  }
]);`,
    language: "javascript",
    keyTakeaway: "GeoJSON stores `[longitude, latitude]` and requires a `2dsphere` index for `$geoNear` and `$geoWithin`."
  },
  {
    id: "mern-medium-116",
    number: 116,
    topic: "MongoDB Queries & Indexing",
    question: "What are Wildcard indexes (`$**`) and Hashed indexes in MongoDB?",
    answer: "**Wildcard indexes** (`createIndex({ 'metadata.$**': 1 })`) automatically index arbitrary dynamic keys inside polymorphic subdocuments. **Hashed indexes** (`createIndex({ userId: 'hashed' })`) hash the field value to distribute writes evenly across shards for monotonically increasing keys (though they don't support range queries).",
    code: `db.products.createIndex({ "attributes.$**": 1 });
db.events.createIndex({ tenantId: "hashed" });`,
    language: "javascript",
    keyTakeaway: "Use scoped wildcard indexes for dynamic attributes and hashed indexes for even shard key distribution."
  },
  {
    id: "mern-medium-117",
    number: 117,
    topic: "MongoDB Queries & Indexing",
    question: "What is the difference between `$elemMatch` and `$regex`, and how do you use `$sample` in aggregations?",
    answer: "`$elemMatch` matches documents where *at least one single array element* satisfies **all** listed conditions simultaneously (without `$elemMatch`, conditions can match across *different* elements). `$regex` performs pattern matching (prefix-anchored `/^foo/` can use indexes; unanchored cannot). `$sample: { size: 5 }` randomly picks N documents in an aggregation pipeline.",
    code: `db.inventory.find({ items: { $elemMatch: { qty: { $gt: 10, $lt: 20 } } } });
db.orders.aggregate([{ $sample: { size: 5 } }]);`,
    language: "javascript",
    keyTakeaway: "Use `$elemMatch` whenever multiple conditions must match the *same* array element."
  },
  {
    id: "mern-medium-118",
    number: 118,
    topic: "Mongoose & MongoDB Modeling",
    question: "How do MongoDB Schema Validation (`$jsonSchema`) and `collMod` enforce integrity at the database level?",
    answer: "Even though MongoDB is schema-flexible, you can attach a JSON Schema `validator` during `createCollection` or on an existing collection via `db.runCommand({ collMod: 'users', validator: { $jsonSchema: ... } })`—blocking invalid writes from *any* service or shell, not just Mongoose.",
    code: `db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email"],
      properties: { email: { bsonType: "string" } }
    }
  }
});`,
    language: "javascript",
    keyTakeaway: "`$jsonSchema` validators enforce document rules directly inside MongoDB across all clients."
  },
  {
    id: "mern-medium-119",
    number: 119,
    topic: "Mongoose & MongoDB Modeling",
    question: "What are common MongoDB schema design patterns like Subset, Tree, and Single View?",
    answer: "The **Subset Pattern** keeps only the most frequently accessed fields (e.g., top 5 reviews) inside the parent document so the working set fits in RAM, storing the full list in a separate collection. The **Tree Pattern** models hierarchies using parent/child refs or materialized paths. **Single View** materializes combined data from multiple sources into one queryable document.",
    language: "javascript",
    keyTakeaway: "Use the Subset Pattern to prevent unbounded arrays from bloating documents and blowing out WiredTiger RAM."
  },
  {
    id: "mern-medium-120",
    number: 120,
    topic: "MongoDB Operations",
    question: "Why did MongoDB deprecate `mapReduce()` in favor of the Aggregation Pipeline?",
    answer: "`mapReduce()` runs single-threaded JavaScript inside the database engine, making it slow and memory-heavy. The C++-native **Aggregation Pipeline** (`$match`, `$group`, `$unwind`, `$project`) runs orders of magnitude faster, uses indexes automatically, and replaces Map-Reduce in modern MongoDB.",
    language: "javascript",
    keyTakeaway: "Always prefer native Aggregation Pipelines over legacy JavaScript `mapReduce` for analytics."
  },
  {
    id: "mern-medium-121",
    number: 121,
    topic: "Testing & Ops",
    question: "How do you write fast integration tests for Mongoose models using `mongodb-memory-server`?",
    answer: "`mongodb-memory-server` spins up a real ephemeral `mongod` instance in memory during your Jest/Mocha/Vitest suite (`beforeAll`/`afterAll`), letting you test real Mongoose validations, unique indexes, transactions, and queries without polluting a shared staging DB.",
    code: `const mongo = await MongoMemoryServer.create();
await mongoose.connect(mongo.getUri());
// Run tests against real Mongoose models, then disconnect & mongo.stop()`,
    language: "javascript",
    keyTakeaway: "`mongodb-memory-server` tests real MongoDB queries and indexes cleanly in CI without external DB state."
  },
  {
    id: "mern-medium-122",
    number: 122,
    topic: "MongoDB Operations",
    question: "How do `mongodump`/`mongorestore` and `mongostat`/`mongotop` help manage MongoDB operations?",
    answer: "`mongodump` and `mongorestore` export and restore BSON backups for migrations or disaster recovery. `mongostat` gives real-time per-second insert/query/lock/memory counters, while `mongotop` shows read/write time spent per collection.",
    code: `mongodump --uri="mongodb://localhost:27017/app" --out=/backup
mongostat --host localhost --port 27017`,
    language: "bash",
    keyTakeaway: "Use `mongostat`/`mongotop` for live cluster telemetry and `mongodump`/`mongorestore` for BSON backups."
  },
  {
    id: "mern-medium-123",
    number: 123,
    topic: "React & Full-Stack",
    question: "What are the tradeoffs of using TypeScript in a full-stack MERN codebase?",
    answer: "TypeScript catches contract mismatches, missing properties, and null/undefined bugs at compile time and improves IDE refactoring across React components and Express controllers—at the cost of a compile step (`tsc`/build config) and maintaining shared DTO/Zod schemas.",
    language: "javascript",
    keyTakeaway: "Pair TypeScript or shared Zod schemas across React and Express to catch API payload mismatches early."
  }
];

