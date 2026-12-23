export const QUESTIONS = [
  {
    id: "mern-hard-001",
    number: 1,
    topic: "MongoDB Performance & Internals",
    question: "What is the ESR (Equality, Sort, Range) rule for designing MongoDB compound indexes?",
    answer:
      "MongoDB B-tree compound indexes sort keys left-to-right. To maximize index selectivity and avoid expensive in-memory blocking sorts (`SORT` stage capped at 100 MB), order compound index fields as: **1) Equality** fields first (`status: 'active'`), **2) Sort** fields next (`createdAt: -1`), and **3) Range** fields last (`price: { $gte: 50 }`). Placing a range key before the sort key prevents the index from delivering pre-sorted results.",
    code: `// Query: { tenantId: "t1", status: "open", total: { $gt: 100 } } sorted by createdAt DESC
// Optimal ESR compound index:
db.orders.createIndex({ tenantId: 1, status: 1, createdAt: -1, total: 1 });`,
    language: "javascript",
    keyTakeaway: "Order compound index keys Equality -> Sort -> Range so MongoDB narrows via index prefix and streams results already sorted."
  },
  {
    id: "mern-hard-002",
    number: 2,
    topic: "MongoDB Performance & Internals",
    question: "What is a covered query in MongoDB, and why is it the fastest possible read?",
    answer:
      "A covered query is satisfied 100% from the B-tree index keys in RAM without ever touching the underlying collection documents (`totalDocsExamined === 0` in `explain()`). Every field in both the filter and projection must exist in the index, and `_id` must be explicitly excluded (`_id: 0`) unless `_id` is part of the index.",
    code: `// Index: { email: 1, role: 1 }
const user = await db.collection("users").findOne(
  { email: "dev@prepgram.io" },
  { projection: { _id: 0, email: 1, role: 1 } }
);`,
    language: "javascript",
    keyTakeaway: "A covered query achieves `totalDocsExamined: 0` by projecting only indexed fields and excluding `_id`."
  },
  {
    id: "mern-hard-003",
    number: 3,
    topic: "MongoDB Performance & Internals",
    question: "How do you read `explain('executionStats')` output to diagnose a slow MongoDB query?",
    answer:
      "Inspect `winningPlan` (look for `COLLSCAN` meaning full collection scan vs `IXSCAN` + `FETCH`, and watch out for an in-memory `SORT` stage) alongside `executionStats`: compare `nReturned` against `totalKeysExamined` and `totalDocsExamined`. Ideally `totalKeysExamined ≈ totalDocsExamined ≈ nReturned`, and `executionTimeMillis` is low.",
    code: `const plan = await db.collection("orders")
  .find({ customerId: id, status: "paid" })
  .sort({ createdAt: -1 })
  .explain("executionStats");

console.log({
  returned: plan.executionStats.nReturned,
  keysExamined: plan.executionStats.totalKeysExamined,
  docsExamined: plan.executionStats.totalDocsExamined,
  ms: plan.executionStats.executionTimeMillis
});`,
    language: "javascript",
    keyTakeaway: "In `explain('executionStats')`, eliminate `COLLSCAN` and blocking `SORT` stages and aim for `nReturned ≈ totalDocsExamined`."
  },
  {
    id: "mern-hard-004",
    number: 4,
    topic: "MongoDB Performance & Internals",
    question: "How do MongoDB multikey indexes work, and what restrictions do they impose?",
    answer:
      "When you index a field containing an array, MongoDB automatically creates a **multikey index** with a separate index entry pointing to the document for every element in the array. Restrictions: 1) a compound multikey index can contain **at most one** array field (preventing Cartesian index explosion), 2) multikey indexes cannot cover queries on the array field, and 3) sharding cannot use a multikey shard key.",
    keyTakeaway: "Multikey indexes allow at most one array field per compound index and cannot produce covered queries on array fields.",
    code: `// Valid: one array field (tags) + scalar field (status)
db.posts.createIndex({ status: 1, tags: 1 });
// Invalid if BOTH tags and categories are arrays on the same document`,
    language: "javascript"
  },
  {
    id: "mern-hard-005",
    number: 5,
    topic: "MongoDB Performance & Internals",
    question: "How do TTL (Time-To-Live) indexes work internally, and when is expiration imprecise?",
    answer:
      "A single-field index on a `Date` (or array of Dates) with `expireAfterSeconds` instructs MongoDB's background TTL monitor thread to delete expired documents automatically. However, the TTL thread runs roughly every **60 seconds** and does not guarantee instant deletion at the exact second of expiry—so security-critical checks (like session or OTP expiry) must still filter `expiresAt > new Date()` in queries.",
    code: `db.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });`,
    language: "javascript",
    keyTakeaway: "TTL indexes sweep expired docs roughly every 60 seconds; always enforce `expiresAt > now` in query filters for strict security."
  },
  {
    id: "mern-hard-006",
    number: 6,
    topic: "MongoDB Performance & Internals",
    question: "When should you use a Partial Index instead of a Sparse Index in MongoDB?",
    answer:
      "A sparse index only indexes documents where the indexed field exists (regardless of value). A **partial index** (`partialFilterExpression`) is strictly more powerful: it indexes only documents matching an arbitrary filter (e.g., `{ isDeleted: false }` or `{ status: 'active' }`), dramatically shrinking index RAM footprint and write amplification while even enforcing conditional uniqueness (e.g., unique email only among active users).",
    code: `db.users.createIndex(
  { email: 1 },
  {
    unique: true,
    partialFilterExpression: { deletedAt: { $type: "null" } }
  }
);`,
    language: "javascript",
    keyTakeaway: "Partial indexes shrink index RAM and support conditional unique constraints that sparse indexes cannot express."
  },
  {
    id: "mern-hard-007",
    number: 7,
    topic: "MongoDB Performance & Internals",
    question: "What are Wildcard Indexes (`$**`) in MongoDB, and when are they appropriate vs risky?",
    answer:
      "Wildcard indexes (`{ 'attributes.$**': 1 }`) automatically index dynamic or polymorphic subdocument keys (like e-commerce product attributes `color`, `size`, `wattage`) without knowing all field names ahead of time. Risk: they cannot enforce uniqueness or support sorting/compound ESR across arbitrary keys, and indexing `$**` on the whole document bloats writes and RAM.",
    code: `// Index dynamic attributes subdocument only
db.products.createIndex({ "attributes.$**": 1 });`,
    language: "javascript",
    keyTakeaway: "Scope wildcard indexes to a dynamic subdocument (`'meta.$**'`) rather than the entire document to control index bloat."
  },
  {
    id: "mern-hard-008",
    number: 8,
    topic: "MongoDB Performance & Internals",
    question: "Why does `$regex` without a leading anchor (`^`) perform poorly in MongoDB, and what are the alternatives?",
    answer:
      "A case-sensitive anchored prefix regex like `/^john/` can use a standard B-tree index range scan. An unanchored regex (`/john/`) or case-insensitive `/^john/i` (without matching index collation) forces a full index or collection scan (`IXSCAN` scanning every key or `COLLSCAN`). Use MongoDB **Atlas Search** (Apache Lucene inverted indexes) or normalized lowercase prefix fields for fast autocomplete and full-text search.",
    code: `// Prefix-anchored case-sensitive regex can bound a B-tree IXSCAN:
await User.find({ handle: { $regex: "^ana" } }).lean();
// For fuzzy/case-insensitive search, use Atlas Search:
// { $search: { index: "users_search", autocomplete: { query: "ana", path: "handle" } } }`,
    language: "javascript",
    keyTakeaway: "Unanchored or case-insensitive `$regex` defeats B-tree index bounds; use Atlas Search or normalized prefix queries instead."
  },
  {
    id: "mern-hard-009",
    number: 9,
    topic: "MongoDB Performance & Internals",
    question: "How do you optimize a MongoDB Aggregation Pipeline for speed and memory limits?",
    answer:
      "1) Place `$match` and `$sort` as early as possible so they leverage collection indexes before documents enter streaming stages. 2) Use `$project`/`$unset` early to strip large fields from pipeline memory. 3) Keep stages within the 100 MB per-stage RAM limit (or pass `{ allowDiskUse: true }`). 4) Avoid unnecessary `$unwind` before filtering—filter array elements with `$filter` or `$match` first.",
    code: `const stats = await Order.aggregate([
  { $match: { status: "paid", createdAt: { $gte: startOfMonth } } },
  { $project: { customerId: 1, total: 1 } },
  { $group: { _id: "$customerId", spent: { $sum: "$total" }, orders: { $sum: 1 } } },
  { $sort: { spent: -1 } },
  { $limit: 10 }
]);`,
    language: "javascript",
    keyTakeaway: "Filter (`$match`) and slim (`$project`) at the top of aggregation pipelines so MongoDB uses indexes and keeps RAM small."
  },
  {
    id: "mern-hard-010",
    number: 10,
    topic: "MongoDB Performance & Internals",
    question: "How does `$lookup` with a sub-pipeline (`let` + `pipeline`) improve join performance in MongoDB?",
    answer:
      "Basic `$lookup` (`localField`/`foreignField`) pulls every matching foreign document before later stages can filter or limit them. Using `$lookup: { from, let, pipeline, as }` lets you push `$match` (using `$expr`), `$sort`, `$limit`, and `$project` directly *inside* the lookup sub-pipeline so only the needed subset of fields/rows crosses into the parent document.",
    code: `Order.aggregate([
  {
    $lookup: {
      from: "reviews",
      let: { prodId: "$productId" },
      pipeline: [
        { $match: { $expr: { $eq: ["$productId", "$$prodId"] }, rating: { $gte: 4 } } },
        { $sort: { createdAt: -1 } },
        { $limit: 3 },
        { $project: { rating: 1, comment: 1 } }
      ],
      as: "topReviews"
    }
  }
]);`,
    language: "javascript",
    keyTakeaway: "Use `$lookup` with `let` + `pipeline` to filter, sort, limit, and project joined records before returning them."
  },
  {
    id: "mern-hard-011",
    number: 11,
    topic: "MongoDB Performance & Internals",
    question: "What is `$facet` in MongoDB aggregations, and what 16 MB limitation must you watch out for?",
    answer:
      "`$facet` runs multiple sub-pipelines in parallel on the same input documents (commonly returning both paginated `items` and `totalCount` in a single round-trip). Because `$facet` outputs a *single BSON document* containing all sub-pipeline result arrays, its combined output cannot exceed MongoDB's **16 MB BSON document limit**—always paginate or summarize inside `$facet` branches.",
    code: `const result = await Product.aggregate([
  { $match: { inStock: true } },
  {
    $facet: {
      items: [{ $sort: { createdAt: -1 } }, { $skip: 0 }, { $limit: 20 }],
      meta: [{ $count: "total" }]
    }
  }
]);`,
    language: "javascript",
    keyTakeaway: "`$facet` combines multiple pipeline outputs into one document, so its combined output is strictly bounded by the 16 MB BSON limit."
  },
  {
    id: "mern-hard-012",
    number: 12,
    topic: "MongoDB Performance & Internals",
    question: "How do multi-document ACID transactions work in MongoDB/Mongoose, and why does `withTransaction()` matter?",
    answer:
      "Multi-document transactions require a **Replica Set** (or sharded cluster) backed by WiredTiger snapshot isolation—standalone single-node `mongod` does not support them. Use `session.withTransaction(async () => { ... })` rather than raw `startTransaction`/`commitTransaction` because `withTransaction` automatically retries transient `TransientTransactionError` and `UnknownTransactionCommitResult` (e.g., `WriteConflict`) errors.",
    code: `const session = await mongoose.startSession();
try {
  await session.withTransaction(async () => {
    await Account.updateOne({ _id: fromId, balance: { $gte: amount } }, { $inc: { balance: -amount } }, { session });
    await Account.updateOne({ _id: toId }, { $inc: { balance: amount } }, { session });
  });
} finally {
  await session.endSession();
}`,
    language: "javascript",
    keyTakeaway: "Always pass `{ session }` to every operation inside `session.withTransaction()` for automatic transient conflict retries on replica sets."
  },
  {
    id: "mern-hard-013",
    number: 13,
    topic: "MongoDB Performance & Internals",
    question: "How do MongoDB Write Concerns (`w: 'majority'`, `j: true`) and Read Concerns (`local`, `majority`, `snapshot`) trade consistency for latency?",
    answer:
      "Write Concern `w: 'majority'` waits until a majority of replica set voting members acknowledge the write (preventing data loss on primary failover), while `j: true` waits for an on-disk journal flush. Read Concern `local` returns the node's latest data (which could roll back on failover), `majority` reads only majority-committed data, and `snapshot` (used in transactions) reads a consistent point-in-time snapshot across documents.",
    code: `await Order.create([orderDoc], {
  session,
  writeConcern: { w: "majority", j: true }
});`,
    language: "javascript",
    keyTakeaway: "Pair `w: 'majority'` with `readConcern: 'majority'` when durability and zero-rollback consistency outweigh minimum write latency."
  },
  {
    id: "mern-hard-014",
    number: 14,
    topic: "MongoDB Performance & Internals",
    question: "What are the risks of using `readPreference: 'secondaryPreferred'` in a MERN application?",
    answer:
      "Reading from secondaries distributes read load, but MongoDB replication is **asynchronous**: a user who just updated their profile on the primary might immediately hit a secondary that hasn't applied the oplog entry yet—causing confusing read-your-own-writes bugs. Additionally, secondaries still perform write replication work, so scaling reads via caching (Redis) or proper indexing is often cleaner.",
    keyTakeaway: "Secondary reads sacrifice read-your-own-writes consistency due to replication lag; reserve them for analytics or stale-tolerant feeds."
  },
  {
    id: "mern-hard-015",
    number: 15,
    topic: "MongoDB Performance & Internals",
    question: "How does MongoDB sharding work, and what makes a good vs bad shard key?",
    answer:
      "Sharding partitions large collections across multiple replica-set shards via `mongos` routers and config servers using a shard key. A good shard key has **high cardinality** (many distinct values), **low frequency** (no single hot value), and **non-monotonic distribution** (avoiding sequential `_id`/timestamps for ranged sharding, which funnel all inserts to one hot shard; use hashed or compound keys like `{ tenantId: 1, _id: 1 }`).",
    code: `// Compound shard key distributing writes evenly while keeping tenant locality
sh.shardCollection("saas.events", { tenantId: 1, _id: "hashed" });`,
    language: "javascript",
    keyTakeaway: "Avoid monotonically increasing or low-cardinality shard keys; high-cardinality compound keys prevent hot shards and jumbo chunks."
  },
  {
    id: "mern-hard-016",
    number: 16,
    topic: "MongoDB Performance & Internals",
    question: "How do you identify and eliminate N+1 query patterns in an Express + Mongoose API?",
    answer:
      "An N+1 bug happens when fetching `N` parent documents (e.g., 50 orders) and then looping with `await` to query `User.findById(order.userId)` 50 separate times. Fix it by collecting unique IDs and executing one batched `$in` query (`User.find({ _id: { $in: userIds } })` mapped in a JS `Map`), using Mongoose `.populate()` (which batches via `$in`), or using `$lookup` in aggregation.",
    code: `const orders = await Order.find().limit(50).lean();
const userIds = [...new Set(orders.map((o) => o.userId))];
const users = await User.find({ _id: { $in: userIds } }).select("name email").lean();
const userById = new Map(users.map((u) => [String(u._id), u]));

const enriched = orders.map((o) => ({ ...o, user: userById.get(String(o.userId)) }));`,
    language: "javascript",
    keyTakeaway: "Replace `await` queries inside `for`/`.map()` loops with a single `$in` batch query or `$lookup`."
  },
  {
    id: "mern-hard-017",
    number: 17,
    topic: "MongoDB Performance & Internals",
    question: "How do MongoDB Change Streams (`collection.watch()`) work, and how do you handle disconnects without missing events?",
    answer:
      "Change Streams tail the replica set's `oplog` to stream real-time `insert`, `update`, `replace`, and `delete` events to Node.js without polling. Every change event carries a `_id` **resume token**: persist the latest resume token and pass `{ resumeAfter: lastToken }` when reopening the stream after a restart or network drop so no events are skipped.",
    code: `const stream = Order.watch([{ $match: { operationType: "insert" } }], {
  fullDocument: "updateLookup"
});

stream.on("change", (event) => {
  saveResumeToken(event._id);
  io.to(String(event.fullDocument.userId)).emit("order:new", event.fullDocument);
});`,
    language: "javascript",
    keyTakeaway: "Persist Change Stream `_id` resume tokens and pass `resumeAfter` on reconnect to guarantee at-least-once real-time event delivery."
  },
  {
    id: "mern-hard-018",
    number: 18,
    topic: "MongoDB Performance & Internals",
    question: "What is the 'working set' in MongoDB WiredTiger, and why does performance fall off a cliff when it exceeds RAM?",
    answer:
      "MongoDB's WiredTiger storage engine caches active indexes and hot documents in an in-memory cache (~50% of system RAM minus 1 GB). As long as your active indexes and frequently accessed documents (working set) fit in WiredTiger RAM, queries run in sub-milliseconds. Once indexes/working set exceed RAM, WiredTiger constantly pages B-tree blocks off disk IOPS, spiking latency exponentially.",
    keyTakeaway: "Keep active indexes and hot documents inside WiredTiger's RAM cache; prune unused indexes and archive cold data."
  },
  {
    id: "mern-hard-019",
    number: 19,
    topic: "MongoDB Performance & Internals",
    question: "How do you implement Optimistic Concurrency Control (OCC) in MongoDB/Mongoose to prevent lost updates?",
    answer:
      "Instead of locking documents, include a version counter (`__v` or `version`) in the `findOneAndUpdate` filter alongside `$inc: { version: 1 }`. If another request modified the document in between read and write, the filter matches zero documents (`null`), letting your Express handler return `409 Conflict` or retry cleanly.",
    code: `const updated = await Document.findOneAndUpdate(
  { _id: id, version: expectedVersion },
  { $set: { content }, $inc: { version: 1 } },
  { new: true }
);
if (!updated) throw new AppError("Conflict: document was modified by another user", 409);`,
    language: "javascript",
    keyTakeaway: "Match `{ _id, version }` and increment `version` atomically in `findOneAndUpdate` to detect concurrent overwrites."
  },
  {
    id: "mern-hard-020",
    number: 20,
    topic: "MongoDB Performance & Internals",
    question: "Why can adding too many indexes hurt a write-heavy MongoDB collection?",
    answer:
      "Every insert, delete, or update touching an indexed field must also update every affected B-tree index synchronously and consume WiredTiger cache RAM. Furthermore, updating a document that shifts array sizes triggers multiple multikey index entries. Audit index usage periodically with `$indexStats` and drop redundant prefix indexes (e.g., `{ a: 1 }` is redundant if `{ a: 1, b: 1 }` exists).",
    code: `// Inspect index hit counts to prune dead or redundant indexes
const indexUsage = await db.collection("orders").aggregate([{ $indexStats: {} }]).toArray();`,
    language: "javascript",
    keyTakeaway: "Each extra index slows writes and consumes WiredTiger RAM; remove unused or redundant prefix indexes via `$indexStats`."
  },
  {
    id: "mern-hard-021",
    number: 21,
    topic: "MongoDB Performance & Internals",
    question: "How do `$out` and `$merge` differ when materializing aggregation results into a collection?",
    answer:
      "`$out` replaces the entire target collection atomically on completion and can only output to a non-sharded collection in the same database. `$merge` (MongoDB 4.2+) is far more flexible: it can incrementally insert, update, or replace matching documents into existing or sharded collections across databases without wiping existing records.",
    code: `await Order.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$day", revenue: { $sum: "$total" } } },
  { $merge: { into: "daily_revenue", on: "_id", whenMatched: "replace", whenNotMatched: "insert" } }
]);`,
    language: "javascript",
    keyTakeaway: "Use `$merge` for incremental materialized-view updates and sharded targets; `$out` performs a full collection swap."
  },
  {
    id: "mern-hard-022",
    number: 22,
    topic: "MongoDB Performance & Internals",
    question: "What are MongoDB Time-Series collections and how do they optimize IoT/metrics storage?",
    answer:
      "Time-series collections (`db.createCollection('metrics', { timeseries: { timeField: 'ts', metaField: 'sensorId' } })`) automatically group consecutive measurements sharing the same `metaField` into compressed columnar-like internal buckets. This drastically reduces disk storage, improves WiredTiger cache density, and speeds up time-range aggregations.",
    code: `await db.createCollection("device_metrics", {
  timeseries: { timeField: "ts", metaField: "deviceId", granularity: "minutes" },
  expireAfterSeconds: 60 * 60 * 24 * 30
});`,
    language: "javascript",
    keyTakeaway: "Time-series collections bucket sequential readings by `metaField` for huge compression and fast time-window scans."
  },
  {
    id: "mern-hard-023",
    number: 23,
    topic: "MongoDB Performance & Internals",
    question: "Why does a case-insensitive query fail to use a standard index unless `collation` matches?",
    answer:
      "A standard MongoDB index uses binary byte-order (`simple`) collation. If you create an index with `{ collation: { locale: 'en', strength: 2 } }`, MongoDB ONLY uses that index for queries that specify the exact same `collation` option—otherwise it falls back to `COLLSCAN`. Storing a normalized lowercase field (e.g. `emailLower`) is often simpler and avoids collation mismatches.",
    code: `// Index and query must use identical collation to avoid COLLSCAN
await db.collection("users").createIndex({ email: 1 }, { collation: { locale: "en", strength: 2 } });
await db.collection("users").findOne({ email: "Dev@Prep.io" }, { collation: { locale: "en", strength: 2 } });`,
    language: "javascript",
    keyTakeaway: "Queries only leverage a collation index when query collation matches index collation exactly; normalizing lowercase fields is simpler."
  },
  {
    id: "mern-hard-024",
    number: 24,
    topic: "MongoDB Performance & Internals",
    question: "What is the 'unbounded array' anti-pattern in MongoDB, and how does the Bucket or Outlier pattern solve it?",
    answer:
      "Pushing an unlimited number of items (followers, audit events, comments) into a single document array causes continuous document reallocation on disk, huge BSON sizes, multikey index blowup, and eventually crashes at the 16 MB limit. Solve it by moving items into a separate referenced collection, bucketing fixed chunks (e.g., 100 logs/doc), or overflowing outliers into linked documents.",
    code: `// Bucket pattern: fixed 100-event buckets avoid 16 MB unbounded arrays
await db.collection("log_buckets").updateOne(
  { streamId: "api-1", count: { $lt: 100 } },
  { $push: { events: event }, $inc: { count: 1 } },
  { upsert: true }
);`,
    language: "javascript",
    keyTakeaway: "Never embed unboundedly growing arrays; extract into referenced collections or fixed-size Bucket documents."
  },
  {
    id: "mern-hard-025",
    number: 25,
    topic: "MongoDB Performance & Internals",
    question: "How does `maxTimeMS()` protect Express + MongoDB services from runaway queries?",
    answer:
      "Passing `.maxTimeMS(3000)` on a Mongoose query or aggregation sets a server-side execution deadline inside MongoDB. If a bad regex, unindexed sort, or heavy aggregation exceeds 3 seconds, MongoDB aborts the operation and frees locks/CPU instead of letting piled-up slow queries exhaust the connection pool.",
    code: `const results = await Product.find(complexFilter)
  .maxTimeMS(2500)
  .lean();`,
    language: "javascript",
    keyTakeaway: "Set `.maxTimeMS()` on expensive or user-driven queries so MongoDB aborts pathological scans before starving your pool."
  },
  {
    id: "mern-hard-026",
    number: 26,
    topic: "MongoDB Performance & Internals",
    question: "What happens during a MongoDB Replica Set election, and how does `retryWrites=true` help Express?",
    answer:
      "If the primary node fails or steps down, healthy secondaries hold a Raft-like election (typically completing in 2–12 seconds) to elect a new primary, during which writes fail temporarily. Enabling `retryWrites=true` in the connection URI tells the driver to automatically retry eligible single-statement write operations once after a new primary is elected.",
    keyTakeaway: "`retryWrites=true` transparently recovers transient single-document write failures during brief primary elections."
  },
  {
    id: "mern-hard-027",
    number: 27,
    topic: "MongoDB Performance & Internals",
    question: "How do you safely handle large MongoDB exports in Node.js without running out of memory?",
    answer:
      "Never call `.toArray()` on 500,000 documents—it buffers the entire dataset in V8 heap memory and triggers OOM crashes. Instead, iterate the MongoDB/Mongoose cursor as an async stream (`Model.find().lean().cursor()`), transform each chunk via a Node `Transform` stream, and pipe directly to the Express `res` or S3.",
    code: `import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

const dbCursor = Order.find({ year: 2026 }).lean().cursor({ batchSize: 500 });
const toNdjson = new Transform({
  objectMode: true,
  transform(doc, _enc, cb) { cb(null, JSON.stringify(doc) + "\\n"); }
});

res.setHeader("Content-Type", "application/x-ndjson");
await pipeline(dbCursor, toNdjson, res);`,
    language: "javascript",
    keyTakeaway: "Stream large collections via `.cursor()` + `pipeline()` so Node processes documents in small batches with constant memory."
  },
  {
    id: "mern-hard-028",
    number: 28,
    topic: "Node.js & Express Production Systems",
    question: "When should you scale Node.js using `node:cluster` / multiple processes vs `worker_threads`?",
    answer:
      "`node:cluster` (or running multiple Kubernetes pods/PM2 instances) spawns separate OS processes with independent V8 heaps and event loops sharing a TCP port—ideal for scaling **HTTP request throughput** across CPU cores. `worker_threads` run lightweight threads inside *one* process sharing memory via `SharedArrayBuffer`—ideal for offloading heavy **CPU-bound tasks** (image processing, bcrypt bursts, PDF/crypto) without blocking the Express event loop.",
    code: `import { Worker } from "node:worker_threads";

function runCpuTask(payload) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./heavy-worker.js", import.meta.url), { workerData: payload });
    worker.once("message", resolve);
    worker.once("error", reject);
  });
}`,
    language: "javascript",
    keyTakeaway: "Use multi-process clustering/pods to scale HTTP I/O across cores; use `worker_threads` to offload CPU-bound computations."
  },
  {
    id: "mern-hard-029",
    number: 29,
    topic: "Node.js & Express Production Systems",
    question: "What is stream backpressure in Node.js, and how does `pipeline()` handle it automatically?",
    answer:
      "Backpressure occurs when a fast `Readable` source produces chunks faster than a slow `Writable` destination (e.g., slow client socket or disk) can flush them. Without backpressure control, chunks pile up in memory until Node crashes. When `writable.write(chunk)` returns `false` (buffer exceeded `highWaterMark`), the producer must pause reading until `'drain'` fires—which `stream.pipeline()` and `.pipe()` automate.",
    code: `function writeWithBackpressure(readable, writable) {
  readable.on("data", (chunk) => {
    if (!writable.write(chunk)) {
      readable.pause();
      writable.once("drain", () => readable.resume());
    }
  });
}`,
    language: "javascript",
    keyTakeaway: "Backpressure pauses fast producers when `writable.write()` returns `false` until `'drain'` fires, preventing unbounded RAM buffering."
  },
  {
    id: "mern-hard-030",
    number: 30,
    topic: "Node.js & Express Production Systems",
    question: "How do you implement zero-downtime graceful shutdown in an Express + MongoDB server?",
    answer:
      "Listen for `SIGTERM` and `SIGINT`: 1) flip a readiness flag (`isShuttingDown = true`) so `/ready` returns `503` and load balancers stop routing new traffic, 2) call `server.close()` (and `server.closeIdleConnections()` in Node 18.2+) to finish in-flight requests without accepting new ones, 3) close MongoDB (`mongoose.connection.close()`) and Redis connections, and 4) set a hard `setTimeout` safety exit (`process.exit(1)`) so hung sockets don't exceed Kubernetes `terminationGracePeriodSeconds`.",
    code: `async function shutdown(signal) {
  console.log(\`Received \${signal}, shutting down gracefully...\`);
  isReady = false;
  const forceExit = setTimeout(() => process.exit(1), 10_000).unref();

  server.close(async () => {
    await mongoose.connection.close();
    clearTimeout(forceExit);
    process.exit(0);
  });
  server.closeIdleConnections?.();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));`,
    language: "javascript",
    keyTakeaway: "Graceful shutdown marks readiness false, drains active requests via `server.close()`, closes DB pools, and enforces a forced timeout."
  },
  {
    id: "mern-hard-031",
    number: 31,
    topic: "Node.js & Express Production Systems",
    question: "How does V8 manage heap memory (Young vs Old Generation), and how do you hunt down a memory leak in Node.js?",
    answer:
      "V8 divides the heap into **New Space** (short-lived objects collected quickly by Scavenge GC) and **Old Space** (long-lived survivors collected by Mark-Sweep-Compact). Memory leaks happen when references remain reachable (unbounded `Map` caches, unremoved `EventEmitter` listeners, closures capturing large `req`/buffers). Diagnose by capturing two Heap Snapshots (`v8.writeHeapSnapshot()` or `--inspect` + Chrome DevTools) under load and comparing retained objects.",
    code: `import v8 from "node:v8";

process.on("SIGUSR2", () => {
  const file = v8.writeHeapSnapshot();
  console.log("Wrote heap snapshot:", file);
});`,
    language: "javascript",
    keyTakeaway: "Compare sequential V8 heap snapshots under load to find growing retainers like unbounded caches or leaked listeners."
  },
  {
    id: "mern-hard-032",
    number: 32,
    topic: "Node.js & Express Production Systems",
    question: "How do you measure Event Loop Lag and Event Loop Utilization (ELU) in production Node.js?",
    answer:
      "Use `perf_hooks.monitorEventLoopDelay({ resolution: 20 })` to measure histogram percentiles (p95/p99) of how long timers wait past their scheduled fire time due to synchronous blocking code. `performance.eventLoopUtilization()` measures the ratio of active work time vs idle polling time—a far truer saturation signal for auto-scaling Node than raw OS CPU%.",
    code: `import { monitorEventLoopDelay, performance } from "node:perf_hooks";

const histogram = monitorEventLoopDelay({ resolution: 20 });
histogram.enable();
// Periodically export histogram.percentile(99) / 1e6 (ms) and performance.eventLoopUtilization()`,
    language: "javascript",
    keyTakeaway: "Monitor `monitorEventLoopDelay` and `eventLoopUtilization()` to detect synchronous blocking before request timeouts cascade."
  },
  {
    id: "mern-hard-033",
    number: 33,
    topic: "Node.js & Express Production Systems",
    question: "What runs on `libuv`'s threadpool (`UV_THREADPOOL_SIZE`), and how can `fs`, `crypto`, or `dns.lookup` cause hidden bottlenecks?",
    answer:
      "`libuv` defaults to a **4-thread** pool (`UV_THREADPOOL_SIZE=4`, max 1024) shared by `fs.*`, `zlib.*`, `crypto.pbkdf2`/`scrypt`, and `dns.lookup()` (used by Node HTTP/Mongo drivers). If 4 slow `fs` or `scrypt` operations saturate all 4 threads, even unrelated `dns.lookup()` calls stall! Increasing `UV_THREADPOOL_SIZE` (matching core/workload) or offloading heavy `bcrypt`/compression helps.",
    keyTakeaway: "Remember `fs`, `crypto`, `zlib`, and `dns.lookup` all share `libuv`'s 4-thread default pool—avoid starving it."
  },
  {
    id: "mern-hard-034",
    number: 34,
    topic: "Node.js & Express Production Systems",
    question: "Why does Node's default `server.keepAliveTimeout` (5000 ms) cause intermittent `502 Bad Gateway` errors behind AWS ALB or Nginx?",
    answer:
      "Node HTTP servers close idle keep-alive connections after **5 seconds**, whereas AWS ALB defaults to a **60-second** idle timeout. If ALB reuses a pooled socket at the exact millisecond Node sends a TCP FIN packet to close it, ALB hits a reset socket and returns `502 Bad Gateway` to the client. Fix: set `server.keepAliveTimeout = 65000` and `server.headersTimeout = 66000` (strictly greater than the load balancer's idle timeout).",
    code: `const server = app.listen(5000);
server.keepAliveTimeout = 65_000;
server.headersTimeout = 66_000;`,
    language: "javascript",
    keyTakeaway: "Set Node's `keepAliveTimeout` and `headersTimeout` higher than your load balancer's idle timeout to stop race-condition 502s."
  },
  {
    id: "mern-hard-035",
    number: 35,
    topic: "Node.js & Express Production Systems",
    question: "How do you defend an Express API against ReDoS (Regular Expression Denial of Service)?",
    answer:
      "Evil inputs against catastrophic-backtracking regexes (like nested quantifiers `(a+)+$`) can freeze Node's single-threaded event loop for minutes on a tiny string. Prevent ReDoS by: 1) avoiding nested quantifiers, 2) using `re2` (linear-time regex engine) or strict input length caps before regex matching, and 3) never compiling raw user strings into `new RegExp(req.query.q)` without escaping metacharacters.",
    code: `function escapeRegex(input) {
  return input.slice(0, 64).replace(/[.*+?^$\{}()|[\\]\\\\]/g, "\\\\$&");
}`,
    language: "javascript",
    keyTakeaway: "Cap input lengths, escape user strings before `new RegExp()`, and avoid backtracking-prone nested quantifiers to prevent ReDoS."
  },
  {
    id: "mern-hard-036",
    number: 36,
    topic: "Node.js & Express Production Systems",
    question: "What is HTTP Parameter Pollution (HPP) in Express, and what runtime crash can it trigger?",
    answer:
      "If a client sends `?role=user&role=admin`, Express parses `req.query.role` as an **Array** `['user', 'admin']` instead of a string. Code expecting a string (e.g., `req.query.role.toLowerCase()`) crashes with `TypeError`, or worse, passes an array into a database query. Prevent this with Zod query schemas (`z.string()`) or explicit `typeof x === 'string'` checks.",
    keyTakeaway: "Duplicate query params become arrays in Express; validate `req.query` strictly with Zod so unexpected arrays fail cleanly with `400`."
  },
  {
    id: "mern-hard-037",
    number: 37,
    topic: "Node.js & Express Production Systems",
    question: "How does Prototype Pollution happen in JavaScript backends, and how do you eliminate the risk?",
    answer:
      "Deep-merging untrusted JSON containing `__proto__`, `constructor`, or `prototype` keys onto plain objects can mutate `Object.prototype`, poisoning property lookups across the entire Node process (potentially bypassing auth checks like `if (user.isAdmin)`). Defend by stripping `__proto__`/`constructor` keys, validating schemas with Zod, using `Map` or `Object.create(null)` for dynamic dictionaries, and avoiding vulnerable deep-merge helpers.",
    code: `const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const safeDict = Object.create(null);
if (!FORBIDDEN_KEYS.has(key)) safeDict[key] = value;`,
    language: "javascript",
    keyTakeaway: "Never recursively merge untrusted objects into `{}`; use validated schemas and `Map`/`Object.create(null)` for dynamic keys."
  },
  {
    id: "mern-hard-038",
    number: 38,
    topic: "Node.js & Express Production Systems",
    question: "How do you propagate client request cancellation (`AbortController`) from Express down into MongoDB or downstream `fetch`?",
    answer:
      "When a browser closes a tab or aborts a `fetch`, Express fires `req.on('close', ...)` (check `!req.complete` or `res.writableEnded` to distinguish premature abort from normal completion). Wire an `AbortController` to `res.on('close')` and pass `controller.signal` into downstream `fetch()` calls (and `maxTimeMS` on MongoDB) to stop wasted backend work immediately.",
    code: `app.get("/api/report", async (req, res, next) => {
  const controller = new AbortController();
  res.on("close", () => {
    if (!res.writableEnded) controller.abort();
  });
  try {
    const upstream = await fetch("https://analytics.internal/run", { signal: controller.signal });
    res.json(await upstream.json());
  } catch (err) {
    if (!controller.signal.aborted) next(err);
  }
});`,
    language: "javascript",
    keyTakeaway: "Listening to `res.on('close')` while `!res.writableEnded` lets Express abort downstream work when clients disconnect."
  },
  {
    id: "mern-hard-039",
    number: 39,
    topic: "Node.js & Express Production Systems",
    question: "What is the Transactional Outbox Pattern in a MERN backend?",
    answer:
      "If you save an `Order` in MongoDB and then publish a Kafka/RabbitMQ/webhook event in application code, a crash right between the two leaves your database and downstream services permanently out of sync. With the Outbox Pattern, write both the `Order` and an `OutboxEvent` document inside the **same MongoDB ACID transaction**, then have a separate relay worker (polling or Change Streams) publish and mark events sent.",
    keyTakeaway: "The Outbox Pattern pairs domain writes and event records in one DB transaction so events are never lost on process crashes."
  },
  {
    id: "mern-hard-040",
    number: 40,
    topic: "Node.js & Express Production Systems",
    question: "How do you scale Socket.IO / WebSockets horizontally across multiple Node.js instances behind a load balancer?",
    answer:
      "1) Enable **sticky sessions** on the load balancer if using Socket.IO HTTP long-polling fallback (so polling requests hit the same Node worker), or force WebSocket-only transport. 2) Attach `@socket.io/redis-adapter` (or Redis Pub/Sub) so when Worker A calls `io.to(room).emit(...)`, Redis broadcasts the event to Worker B and Worker C to reach sockets connected there.",
    code: `import { createAdapter } from "@socket.io/redis-adapter";

const pubClient = createClient({ url: process.env.REDIS_URL });
const subClient = pubClient.duplicate();
await Promise.all([pubClient.connect(), subClient.connect()]);
io.adapter(createAdapter(pubClient, subClient));`,
    language: "javascript",
    keyTakeaway: "Horizontal WebSocket scaling requires a Redis Pub/Sub adapter to bridge rooms across Node processes, plus sticky sessions if polling is enabled."
  },
  {
    id: "mern-hard-041",
    number: 41,
    topic: "Node.js & Express Production Systems",
    question: "How do Circuit Breakers and Exponential Backoff with Jitter protect MERN microservices?",
    answer:
      "Blindly retrying a failing downstream API creates retry storms that keep the struggling service down. Add **exponential backoff with random jitter** (`base * 2^attempt + random`) to spread retries, and wrap unreliable dependencies in a **Circuit Breaker** (Closed -> Open after failure threshold -> Half-Open probe) so Express fails fast instead of queueing threads/sockets.",
    keyTakeaway: "Combine exponential backoff + jitter with a Circuit Breaker to prevent retry storms and cascading latency."
  },
  {
    id: "mern-hard-042",
    number: 42,
    topic: "Node.js & Express Production Systems",
    question: "How do `server.requestTimeout` and `server.headersTimeout` protect Express from Slowloris attacks?",
    answer:
      "Slowloris holds server connections open by sending HTTP headers or body bytes agonizingly slowly. Node 18+ enables `server.headersTimeout` (60s) and `server.requestTimeout` (300s) by default, closing sockets that fail to complete headers or full requests in time. Tune `requestTimeout` lower (e.g., 30s) for standard JSON APIs while raising it only on dedicated upload/stream routes.",
    code: `const server = app.listen(5000);
server.headersTimeout = 15_000;
server.requestTimeout = 30_000;`,
    language: "javascript",
    keyTakeaway: "Tighten `server.headersTimeout` and `server.requestTimeout` to drop slow-drip Slowloris connections automatically."
  },
  {
    id: "mern-hard-043",
    number: 43,
    topic: "Node.js & Express Production Systems",
    question: "How do you CPU-profile a sluggish Node.js Express endpoint in production or staging?",
    answer:
      "Start Node with `--cpu-prof` (or trigger `inspector.Session` `Profiler.start`/`stop` dynamically on signal) to record a `.cpuprofile` file, then load it into Chrome DevTools Performance tab or `speedscope` to inspect flamegraphs and isolate synchronous hotspots (like heavy `JSON.stringify`, regexes, or synchronous crypto).",
    code: `node --cpu-prof --cpu-prof-dir=./profiles server.js`,
    language: "bash",
    keyTakeaway: "Use `--cpu-prof` and flamegraphs to pinpoint synchronous JS hotspots blocking the event loop."
  },
  {
    id: "mern-hard-044",
    number: 44,
    topic: "Node.js & Express Production Systems",
    question: "Why can `node_modules` barrel files (`index.js` re-exporting everything) bloat bundles and slow Node startup?",
    answer:
      "Barrel files (`export * from './a'; export * from './b';`) force Node and bundlers (Vite/Webpack) to parse dozens of unused modules when importing a single helper, hurting cold-start time, server memory, and sometimes defeating tree-shaking if imported modules have side effects. Import directly from specific subpaths instead.",
    keyTakeaway: "Avoid sprawling barrel re-exports (`index.js`) so bundlers tree-shake cleanly and Node cold starts stay fast."
  },
  {
    id: "mern-hard-045",
    number: 45,
    topic: "Node.js & Express Production Systems",
    question: "How do you handle distributed background jobs (emails, PDFs, webhooks) reliably in MERN using BullMQ?",
    answer:
      "Offload slow or failure-prone side effects from Express HTTP requests into a Redis-backed **BullMQ** queue. Express enqueues a job in milliseconds and returns `202 Accepted` (or `201`), while separate worker processes execute jobs with concurrency caps, exponential retry backoff, job deduplication IDs, and Dead-Letter Queues (DLQ) for failed jobs.",
    code: `import { Queue } from "bullmq";

const emailQueue = new Queue("emails", { connection: redisConnection });
await emailQueue.add("welcome", { userId: user.id }, {
  attempts: 5,
  backoff: { type: "exponential", delay: 2000 }
});`,
    language: "javascript",
    keyTakeaway: "Use Redis-backed job queues (BullMQ) for slow or retryable async work instead of blocking or fire-and-forgetting inside Express."
  },
  {
    id: "mern-hard-046",
    number: 46,
    topic: "Node.js & Express Production Systems",
    question: "How does Kubernetes differentiate `/healthz` (liveness) from `/readyz` (readiness) in a Node/Express container?",
    answer:
      "`/healthz` (liveness) checks only whether the Node event loop is alive and not deadlocked—if it fails, Kubernetes restarts the pod. `/readyz` (readiness) verifies MongoDB/Redis connectivity and checks `!isShuttingDown`—if it fails, Kubernetes temporarily removes the pod from Service load balancing without restarting it (crucial during DB blips or graceful shutdown).",
    keyTakeaway: "Keep liveness lightweight (process alive) and check DB/shutdown flags in readiness so transient DB blips don't trigger pod crash-loops."
  },
  {
    id: "mern-hard-047",
    number: 47,
    topic: "Node.js & Express Production Systems",
    question: "How do you instrument end-to-end OpenTelemetry tracing across React, Express, and MongoDB?",
    answer:
      "Use `@opentelemetry/sdk-node` with auto-instrumentations for `http`, `express`, `mongodb`/`mongoose`, and `ioredis`. Express extracts incoming W3C `traceparent` headers sent by the frontend, automatically creates child spans for middleware and MongoDB queries, and exports traces to Jaeger/Tempo/Datadog to visualize exact cross-service latency.",
    keyTakeaway: "OpenTelemetry propagates W3C `traceparent` context across HTTP, Express, Redis, and MongoDB spans automatically."
  },
  {
    id: "mern-hard-048",
    number: 48,
    topic: "Node.js & Express Production Systems",
    question: "Why can `JSON.stringify()` on massive Express API responses stall the event loop, and how do you mitigate it?",
    answer:
      "`JSON.stringify()` is synchronous C++ execution on the main thread; serializing a 15 MB array blocks every other concurrent request for tens of milliseconds. Mitigate by enforcing strict pagination caps (`maxLimit = 100`), projecting minimal fields with `.lean()`, using `fast-json-stringify` (schema-compiled serializer), or streaming NDJSON.",
    keyTakeaway: "Bound response sizes via strict pagination and field selection so synchronous `JSON.stringify` never stalls the event loop."
  },
  {
    id: "mern-hard-049",
    number: 49,
    topic: "Node.js & Express Production Systems",
    question: "What happens if a MongoDB connection drops temporarily while Express is running, and how should Mongoose be configured?",
    answer:
      "Mongoose buffers commands briefly (configurable via `bufferCommands`) and automatically reconnects via the MongoDB driver's topology monitor. However, indefinite buffering during a prolonged outage stalls HTTP requests until timeouts; set reasonable `serverSelectionTimeoutMS` (e.g., `5000`), monitor `disconnected`/`reconnected` events, and fail `/readyz` when `mongoose.connection.readyState !== 1`.",
    keyTakeaway: "Tune `serverSelectionTimeoutMS` and check `readyState === 1` on `/readyz` so DB outages fail fast instead of piling up buffered requests."
  },
  {
    id: "mern-hard-050",
    number: 50,
    topic: "Node.js & Express Production Systems",
    question: "How do you manage zero-downtime MongoDB schema migrations in a rolling Express deployment?",
    answer:
      "Use the **Expand-and-Contract** pattern: 1) **Expand**: deploy code that writes both old and new field shapes and reads gracefully from either; 2) **Backfill**: run an idempotent batched background script to migrate historical documents; 3) **Contract**: once all running instances read the new shape, remove fallback code and unset old fields.",
    keyTakeaway: "Expand-and-contract migrations keep old and new rolling Express pods compatible without taking the database offline."
  },
  {
    id: "mern-hard-051",
    number: 51,
    topic: "Node.js & Express Production Systems",
    question: "How does Node's internal Buffer slab pooling (`Buffer.poolSize = 8192`) affect memory retention?",
    answer:
      "Small `Buffer.allocUnsafe(size)` allocations (`<= 4096` bytes) are sliced out of a shared 8 KB slab to reduce C++ allocation overhead. If a tiny Buffer slice from that slab is held long-term in a cache, it can keep the underlying 8 KB `ArrayBuffer` alive. For long-lived small buffers, `Buffer.alloc` or copying prevents accidental slab retention.",
    keyTakeaway: "Small unsafe buffer slices share an 8 KB pool; long-lived references can pin the entire slab in memory."
  },
  {
    id: "mern-hard-052",
    number: 52,
    topic: "Node.js & Express Production Systems",
    question: "Why should stateless or serverless functions (AWS Lambda / Vercel) cache the MongoDB client outside the handler?",
    answer:
      "Opening a new `MongoClient.connect()` inside every serverless invocation causes TLS/SCRAM handshake latency and rapidly exhausts MongoDB Atlas connection limits (`maxConnections`) under burst traffic. Cache the connection promise in module scope (`globalThis`) to reuse across warm invocations, keep `maxPoolSize` small (e.g., `5–10`), and use connection proxies if scaling to thousands of lambdas.",
    keyTakeaway: "Cache the DB client promise outside serverless handlers and lower `maxPoolSize` to avoid Atlas connection storms."
  },
  {
    id: "mern-hard-053",
    number: 53,
    topic: "Node.js & Express Production Systems",
    question: "How do you safely parse and validate untrusted JSON webhook payloads with strict schema + signature checks?",
    answer:
      "1) Capture the raw bytes via `express.raw()` with a strict size limit, 2) verify the HMAC-SHA256 signature using `crypto.timingSafeEqual()`, 3) check the timestamp header to reject replay attacks older than 5 minutes, 4) `JSON.parse` inside `try/catch`, and 5) validate event shape with Zod + deduplicate `event.id` idempotently in MongoDB/Redis.",
    keyTakeaway: "Webhook handlers must verify raw HMACs in constant time, enforce timestamp windows, and deduplicate event IDs."
  },
  {
    id: "mern-hard-054",
    number: 54,
    topic: "React Architecture & Performance",
    question: "What is React Fiber, and how does it enable concurrent rendering?",
    answer:
      "React Fiber (introduced in React 16+) replaced the recursive call-stack reconciler with a singly linked-list tree of **Fiber nodes** (`child`, `sibling`, `return`). Because traversal is iterative rather than recursive, React can pause low-priority render work mid-tree, yield to the browser to handle high-priority user input (clicks/typing), and resume or discard work before running the synchronous **commit phase**.",
    keyTakeaway: "Fiber represents components as an interruptible linked-list work queue, separating async-capable rendering from atomic DOM commits."
  },
  {
    id: "mern-hard-055",
    number: 55,
    topic: "React Architecture & Performance",
    question: "What are the two core heuristics of React's Reconciliation (diffing) algorithm?",
    answer:
      "To diff trees in O(n) instead of O(n^3): 1) **Different element types** (`<div>` -> `<section>`, or `<CompA>` -> `<CompB>`) tear down the entire old subtree and mount a fresh one from scratch (destroying state); **same element type** keeps the DOM node/component instance and patches only changed props. 2) **`key` props** match children across renders in lists so moves don't cause destroy-and-recreate.",
    keyTakeaway: "Changing an element's type remounts its subtree; preserving type + stable `key` preserves state and DOM nodes."
  },
  {
    id: "mern-hard-056",
    number: 56,
    topic: "React Architecture & Performance",
    question: "How does `useTransition` keep a heavy React UI responsive during expensive state updates?",
    answer:
      "`const [isPending, startTransition] = useTransition()` lets you mark a non-urgent state update (such as filtering 20,000 rows or switching heavy tabs) inside `startTransition(() => setFilter(q))`. React keeps urgent updates (like typing in `<input>`) synchronous while rendering the transition interruptibly in the background, showing `isPending` indicators without freezing user input.",
    code: `const [isPending, startTransition] = useTransition();
const [query, setQuery] = useState("");
const [listFilter, setListFilter] = useState("");

function handleChange(e) {
  setQuery(e.target.value); // Urgent: instant input echo
  startTransition(() => setListFilter(e.target.value)); // Interruptible background render
}`,
    language: "jsx",
    keyTakeaway: "`useTransition` separates urgent input updates from interruptible heavy renders without artificial timer delays."
  },
  {
    id: "mern-hard-057",
    number: 57,
    topic: "React Architecture & Performance",
    question: "How does `useDeferredValue` differ from debouncing (`setTimeout`)?",
    answer:
      "Debouncing always waits a fixed delay (e.g., 300 ms) even on a fast laptop, and doesn't cancel mid-render work once started. `useDeferredValue(value)` integrates with React's concurrent scheduler: on fast devices it updates almost immediately; on slow devices it yields to typing frames and automatically interrupts obsolete renders when newer values arrive.",
    code: `function SearchResults({ query }) {
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;
  return <HeavyList query={deferredQuery} style={{ opacity: isStale ? 0.6 : 1 }} />;
}`,
    language: "jsx",
    keyTakeaway: "`useDeferredValue` adapts dynamically to device CPU speed and interrupts stale renders, unlike fixed-delay debouncing."
  },
  {
    id: "mern-hard-058",
    number: 58,
    topic: "React Architecture & Performance",
    question: "What is the 'render-as-you-fetch' pattern with `<Suspense>` compared to 'fetch-on-render' waterfalls?",
    answer:
      "In fetch-on-render (`useEffect` inside a parent and nested child), Child can't even start fetching until Parent's JS finishes fetching and mounts Child—causing sequential network waterfalls. Render-as-you-fetch (e.g., React Router loaders, TanStack Query prefetching, or RSCs) starts all required API requests in parallel *at navigation start* while `<Suspense fallback={...}>` streams/renders fallbacks until promises resolve.",
    keyTakeaway: "Kick off data fetches at route/interaction boundaries before rendering subtrees to eliminate nested `useEffect` waterfalls."
  },
  {
    id: "mern-hard-059",
    number: 59,
    topic: "React Architecture & Performance",
    question: "How do `React.lazy()` code splitting and chunk-load failures after new deployments interact?",
    answer:
      "`React.lazy(() => import('./AdminPage'))` splits routes into separate JS chunks loaded on demand inside `<Suspense>`. However, if a user has an older `index.html` tab open when you deploy new hashed chunks (`AdminPage.abc123.js` deleted), clicking that route throws a `ChunkLoadError`. Wrap lazy routes in an Error Boundary that detects chunk-load failures and triggers a controlled `window.location.reload()` (guarded against infinite reload loops).",
    code: `const AdminPanel = lazy(() => import("./pages/AdminPanel"));

<ErrorBoundary fallback={<ChunkRecoveryPrompt />}>
  <Suspense fallback={<PageSkeleton />}>
    <AdminPanel />
  </Suspense>
</ErrorBoundary>`,
    language: "jsx",
    keyTakeaway: "Pair `React.lazy` + `<Suspense>` with an Error Boundary capable of recovering from stale-deployment chunk 404 errors."
  },
  {
    id: "mern-hard-060",
    number: 60,
    topic: "React Architecture & Performance",
    question: "How do React Server Components (RSC) differ from traditional SSR (Server-Side Rendering)?",
    answer:
      "Traditional SSR renders *every* component to HTML on the server, but still ships the entire component JavaScript bundle to the browser to **hydrate** event listeners and state. **React Server Components** execute *exclusively* on the server (able to query MongoDB directly), ship **zero component JS** to the client, and stream serialized UI payloads—while only `'use client'` boundaries ship interactive JS.",
    code: `// Server Component (0 KB client JS, direct DB access)
export default async function DashboardPage() {
  const stats = await Order.aggregate([...]);
  return <InteractiveChart initialStats={stats} />; // "use client"
}`,
    language: "jsx",
    keyTakeaway: "SSR still ships and hydrates full JS bundles; RSCs run only on the server with zero client JS cost."
  },
  {
    id: "mern-hard-061",
    number: 61,
    topic: "React Architecture & Performance",
    question: "What causes React Hydration Mismatch errors, and how do you resolve them?",
    answer:
      "Hydration attaches event handlers to SSR-generated HTML expecting the client's first render to match the server's output identically. Mismatches occur when initial render reads client-only/non-deterministic values (`Date.now()`, `Math.random()`, `window.innerWidth`, locale-formatted dates, or browser extensions mutating DOM). Fix by deferring client-only UI into `useEffect` (two-pass render) or using `useId()`.",
    code: `function LocalTime({ iso }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return <time>{mounted ? new Date(iso).toLocaleString() : iso}</time>;
}`,
    language: "jsx",
    keyTakeaway: "Keep initial SSR and client first-render output identical; defer browser-only reads into `useEffect`."
  },
  {
    id: "mern-hard-062",
    number: 62,
    topic: "React Architecture & Performance",
    question: "How does Streaming SSR with Selective Hydration (`renderToPipeableStream`) improve Time to Interactive (TTI)?",
    answer:
      "Classic `renderToString` blocks the entire page until the slowest API query completes, then forces the browser to hydrate the whole DOM synchronously. `renderToPipeableStream` + `<Suspense>` flushes the page shell immediately, streams slow `<Suspense>` sections as HTML chunks later, and **selectively hydrates** whatever section the user clicks first.",
    keyTakeaway: "Streaming SSR with `<Suspense>` eliminates slow-data TTFB blocking and prioritizes hydration where the user interacts."
  },
  {
    id: "mern-hard-063",
    number: 63,
    topic: "React Architecture & Performance",
    question: "How do React 19's `useActionState`, `useFormStatus`, and `useOptimistic` streamline mutations?",
    answer:
      "`useActionState(actionFn, initialState)` wraps async form submissions with built-in `[state, formAction, isPending]` tracking. `useFormStatus()` lets nested submit buttons read parent `<form>` `pending` state without prop drilling. `useOptimistic(serverState, updateFn)` displays temporary optimistic state during an active transition/action and automatically reverts or reconciles when the async action settles.",
    code: `const [error, submitAction, isPending] = useActionState(async (_prev, formData) => {
  const res = await fetch("/api/profile", { method: "POST", body: formData });
  return res.ok ? null : "Update failed";
}, null);`,
    language: "jsx",
    keyTakeaway: "React 19 action hooks natively manage pending states, nested form status, and automatic optimistic rollback."
  },
  {
    id: "mern-hard-064",
    number: 64,
    topic: "React Architecture & Performance",
    question: "What makes React's `use(resource)` API unique compared to traditional hooks like `useContext`?",
    answer:
      "Unlike standard hooks (`useState`, `useEffect`, `useContext`), `use()` can be called **conditionally** inside `if` blocks and loops! It accepts either a `Context` or a `Promise`—suspending the component to the nearest `<Suspense>` boundary until the promise resolves (and rejecting to the nearest Error Boundary).",
    code: `function UserDetails({ userPromise, showDetails }) {
  if (!showDetails) return null;
  const user = use(userPromise); // Callable conditionally!
  return <p>{user.name}</p>;
}`,
    language: "jsx",
    keyTakeaway: "`use()` is the first React hook-like API callable inside conditionals, reading Context or unwrapping Promises with `<Suspense>`."
  },
  {
    id: "mern-hard-065",
    number: 65,
    topic: "React Architecture & Performance",
    question: "What is 'tearing' in concurrent React rendering, and how does `useSyncExternalStore` eliminate it?",
    answer:
      "Because concurrent rendering can pause mid-tree and yield to external mutations (e.g., a Redux store or `window` event changing between Component A rendering and Component B rendering), two components in the *same render pass* could read different versions of the external store ('visual tearing'). `useSyncExternalStore` detects external store mutations during render and forces a consistent synchronous re-render.",
    code: `const subscribe = (cb) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};
const isOnline = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);`,
    language: "jsx",
    keyTakeaway: "`useSyncExternalStore` guarantees tear-free consistency when concurrent renders read mutable external stores."
  },
  {
    id: "mern-hard-066",
    number: 66,
    topic: "React Architecture & Performance",
    question: "How does list virtualization (`@tanstack/react-virtual` / `react-window`) keep 50,000-row tables fast?",
    answer:
      "Rendering 50,000 DOM nodes exhausts browser layout, paint, and React reconciliation memory. Virtualization measures the scroll container viewport and mounts **only the visible rows** (plus a tiny overscan buffer of ~5 rows above/below), recycling positions via `transform: translateY(...)` so DOM node count stays constant (~25 nodes) regardless of dataset size.",
    code: `const rowVirtualizer = useVirtualizer({
  count: rows.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 48,
  overscan: 5
});`,
    language: "jsx",
    keyTakeaway: "Windowing/virtualization renders only visible viewport items, keeping DOM size and frame times O(1) for massive lists."
  },
  {
    id: "mern-hard-067",
    number: 67,
    topic: "React Architecture & Performance",
    question: "How do you diagnose unnecessary re-renders with React DevTools Profiler?",
    answer:
      "Record an interaction in the **Profiler** tab with 'Record why each component rendered' enabled. Inspect the **Flamegraph** and **Ranked** charts to spot gray (skipped) vs wide yellow/orange (slow) bars, hover to see whether a component rendered due to parent render, hook change, context change, or specific unstable prop references (inline objects/callbacks breaking `React.memo`).",
    keyTakeaway: "Use React DevTools Profiler's 'why did this render' flamegraphs to target genuine bottlenecks before adding memoization."
  },
  {
    id: "mern-hard-068",
    number: 68,
    topic: "React Architecture & Performance",
    question: "Why doesn't React Context have built-in selectors, and how do stores like Zustand avoid unnecessary re-renders?",
    answer:
      "When a Context value object updates (`{ user, theme, notifications }`), React notifies **every** component calling `useContext(AppContext)`, even if that component only reads `theme` and `notifications` changed. External stores like Zustand subscribe via `useSyncExternalStore` with selector equality (`useStore(s => s.theme)`), triggering a re-render *only* when the selected slice changes.",
    keyTakeaway: "Context broadcasts to all consumers on any value change; slice selectors via `useSyncExternalStore` isolate updates to affected components."
  },
  {
    id: "mern-hard-069",
    number: 69,
    topic: "React Architecture & Performance",
    question: "How do memory leaks happen in long-lived React SPAs, and how do you audit them?",
    answer:
      "Common SPA leaks: uncleaned `window`/`document` event listeners, `IntersectionObserver`/`ResizeObserver` without `.disconnect()`, unclosed WebSockets, intervals referencing stale closures, and global caches holding unmounted component callbacks. Audit via Chrome DevTools Memory heap snapshots after navigating back and forth between routes to look for 'Detached HTMLDivElement' trees.",
    keyTakeaway: "Always pair observers, WebSockets, timers, and global listeners with `useEffect` cleanup and verify zero detached DOM nodes in heap snapshots."
  },
  {
    id: "mern-hard-070",
    number: 70,
    topic: "React Architecture & Performance",
    question: "Why do runtime CSS-in-JS libraries create performance overhead in concurrent React / SSR compared to zero-runtime CSS?",
    answer:
      "Runtime CSS-in-JS injects `<style>` tags dynamically *during render*, forcing style recalculation across the DOM during concurrent render passes and adding JS bundle/hydration weight (and incompatibility with Server Components). Build-time solutions (Tailwind CSS, CSS Modules, Vanilla Extract) generate static CSS upfront with zero render-time style injection.",
    keyTakeaway: "Static/zero-runtime CSS (CSS Modules, Tailwind, Vanilla Extract) eliminates render-phase style injection and works seamlessly with RSCs."
  },
  {
    id: "mern-hard-071",
    number: 71,
    topic: "React Architecture & Performance",
    question: "How do you offload heavy client-side work (like parsing a 50 MB CSV or crypto hashing) in React using Web Workers?",
    answer:
      "Move CPU-heavy parsing/computation into a dedicated Web Worker (`new Worker(new URL('./csv.worker.js', import.meta.url), { type: 'module' })`), communicate via `postMessage` / `onmessage` (or `Comlink`), and clean up with `worker.terminate()` in `useEffect` cleanup so the React UI main thread stays locked at 60fps.",
    code: `useEffect(() => {
  const worker = new Worker(new URL("./csv.worker.js", import.meta.url), { type: "module" });
  worker.onmessage = (e) => setParsedRows(e.data);
  worker.postMessage(file);
  return () => worker.terminate();
}, [file]);`,
    language: "jsx",
    keyTakeaway: "Web Workers keep main-thread UI animations and typing fluid during heavy client-side data processing."
  },
  {
    id: "mern-hard-072",
    number: 72,
    topic: "React Architecture & Performance",
    question: "How does `ErrorBoundary` recovery with `resetKeys` work for transient network errors?",
    answer:
      "Once an Error Boundary catches an error, it stays stuck in its fallback state unless reset. Using `resetKeys={[location.pathname, retryCount]}` (e.g., via `react-error-boundary`) automatically clears the error state when the user navigates to another route or clicks 'Retry', re-attempting the render cleanly.",
    keyTakeaway: "`resetKeys` lets Error Boundaries recover automatically on route navigation or explicit user retry."
  },
  {
    id: "mern-hard-073",
    number: 73,
    topic: "React Architecture & Performance",
    question: "How do you design state with discriminated unions / explicit state machines to prevent 'impossible states' in React?",
    answer:
      "Instead of separate booleans `{ isLoading: true, isError: true, data: [...] }` that can accidentally become true simultaneously, model state as a single `status` discriminant (`'idle' | 'loading' | 'success' | 'error'`) managed by `useReducer` so transitions like `FETCH_SUCCESS` atomically clear errors and loading flags.",
    code: `// Eliminates impossible states like isLoading: true && error !== null
const initialState = { status: "idle", data: null, error: null };`,
    language: "javascript",
    keyTakeaway: "Model async UI with a single `status` enum in `useReducer` rather than independent boolean flags."
  },
  {
    id: "mern-hard-074",
    number: 74,
    topic: "React Architecture & Performance",
    question: "How does the React Compiler (formerly React Forget) optimize re-renders automatically?",
    answer:
      "The React Compiler is a build-time Babel/compiler pass that analyzes component data flow (assuming components follow the Rules of React—pure render, immutable props/state) and automatically inserts fine-grained memoization checks for values, JSX elements, and callbacks—removing manual `useMemo`, `useCallback`, and `React.memo` boilerplate.",
    keyTakeaway: "React Compiler auto-memoizes pure components and callbacks at build time, rewarding strict adherence to React purity rules."
  },
  {
    id: "mern-hard-075",
    number: 75,
    topic: "React Architecture & Performance",
    question: "How does placing a `key` on a conditional branch vs omitting it affect subtree state when toggling between two modes?",
    answer:
      "If `<Counter isTeamA={true} />` and `<Counter isTeamA={false} />` render at the same tree position without distinct `key`s, React sees the same component type and **preserves** `Counter`'s internal state. Adding `key={isTeamA ? 'teamA' : 'teamB'}` forces React to unmount and mount fresh state on switch.",
    code: `// Distinct keys reset Editor internal draft state when switching modes
{mode === "md" ? <Editor key="md" mode="md" /> : <Editor key="rich" mode="rich" />}`,
    language: "jsx",
    keyTakeaway: "React preserves state for same-type elements at the same position unless a changing `key` explicitly resets identity."
  },
  {
    id: "mern-hard-076",
    number: 76,
    topic: "React Architecture & Performance",
    question: "How do you safely store the latest callback inside a custom hook without causing `useEffect` to re-subscribe every render?",
    answer:
      "Store the incoming callback in a `useRef` updated inside `useLayoutEffect` (or during effect sync), then invoke `callbackRef.current(...)` inside your `[]`-dependency subscription `useEffect` (often called the `useEffectEvent` / latest-ref pattern). Your WebSocket or timer stays connected once while always executing the freshest closure.",
    code: `function useLatestCallback(fn) {
  const ref = useRef(fn);
  useLayoutEffect(() => { ref.current = fn; });
  return useCallback((...args) => ref.current(...args), []);
}`,
    language: "jsx",
    keyTakeaway: "The latest-ref pattern lets long-lived subscriptions invoke fresh callbacks without tearing down and re-subscribing on every render."
  },
  {
    id: "mern-hard-077",
    number: 77,
    topic: "React Architecture & Performance",
    question: "How do you analyze and shrink bloated React production bundles in Vite/Rollup?",
    answer:
      "Inspect chunk composition with `rollup-plugin-visualizer`: replace heavy libraries (`moment` -> `date-fns`/`Intl`, full `lodash` -> `lodash-es` or native JS), split rarely used admin/chart/PDF routes via `React.lazy`, fix barrel-file imports (`@mui/icons-material/Home` vs `@mui/icons-material`), and ensure `NODE_ENV=production` strips dev-only React warnings.",
    keyTakeaway: "Audit chunks with a bundle visualizer to eliminate heavy transitive libraries, non-tree-shaken barrels, and eagerly loaded routes."
  },
  {
    id: "mern-hard-078",
    number: 78,
    topic: "React Architecture & Performance",
    question: "Why does prefetching on hover/focus (`onMouseEnter`) dramatically improve perceived speed in MERN SPAs?",
    answer:
      "Users typically hover over a link for 100–300 ms before clicking. Triggering both the lazy route chunk `import('./PostPage')` and `queryClient.prefetchQuery(...)` on `onMouseEnter` / `onFocus` hides network latency inside human reaction time so navigation feels instantaneous.",
    keyTakeaway: "Prefetching lazy JS chunks and API queries on link hover/focus masks backend round-trip latency."
  },
  {
    id: "mern-hard-079",
    number: 79,
    topic: "React Architecture & Performance",
    question: "What makes render purity essential in Concurrent React, and what breaks when components mutate external objects during render?",
    answer:
      "In concurrent mode, React may invoke a component's render function multiple times or abort a render partway through without committing. Mutating a prop, module-level variable, or pushing to an array passed in props during render causes duplicated items, stale data, and bugs that StrictMode's double-render specifically catches.",
    keyTakeaway: "Render functions must be pure and idempotent so aborted or repeated concurrent render passes cause zero side effects."
  },
  {
    id: "mern-hard-080",
    number: 80,
    topic: "Security, Redis Caching & Scaling",
    question: "How does NoSQL Injection occur in Express + MongoDB, and why isn't `express-mongo-sanitize` alone enough without type validation?",
    answer:
      "If `req.body` contains JSON `{ \"email\": { \"$ne\": null }, \"password\": { \"$gt\": \"\" } }` and Express passes `req.body.email` directly to `User.findOne({ email: req.body.email })`, MongoDB evaluates `$ne`/`$gt` operators—potentially bypassing auth! Beyond stripping `$` and `.` keys (`mongo-sanitize`), enforce strict **Zod type validation** (`z.string()`) and Mongoose `sanitizeFilter` so unexpected objects are rejected with `400`.",
    code: `// Vulnerable: User.findOne({ email: req.body.email }) when email is { "$ne": "" }
// Safe: Zod guarantees email is a string before reaching MongoDB
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});`,
    language: "javascript",
    keyTakeaway: "Enforce primitive string schemas (Zod) on every query input—never pass unvalidated objects into MongoDB filters."
  },
  {
    id: "mern-hard-081",
    number: 81,
    topic: "Security, Redis Caching & Scaling",
    question: "How does Refresh Token Rotation with Reuse Detection neutralize stolen refresh tokens?",
    answer:
      "Issue short-lived access tokens (5–15 min) paired with opaque, single-use refresh tokens stored hashed in Redis/MongoDB under a **token family ID**. Each `/refresh` call invalidates the presented token and issues a brand-new token in the same family. If an attacker (or legitimate user) ever replays an *already-used* refresh token, the server detects reuse and immediately revokes the **entire token family**, forcing re-login.",
    code: `// Inside POST /api/auth/refresh
const record = await RefreshToken.findOne({ tokenHash });
if (!record || record.usedAt) {
  // Token reuse detected! Revoke entire family
  if (record) await RefreshToken.deleteMany({ familyId: record.familyId });
  return res.status(401).json({ error: "Session compromised, please log in again" });
}
await RefreshToken.updateOne({ _id: record._id }, { $set: { usedAt: new Date() } });`,
    language: "javascript",
    keyTakeaway: "Rotate refresh tokens on every use and revoke the whole token family immediately if a previously spent token is replayed."
  },
  {
    id: "mern-hard-082",
    number: 82,
    topic: "Security, Redis Caching & Scaling",
    question: "How can you revoke stateless JWT access tokens immediately on logout or password change without defeating JWT performance?",
    answer:
      "Keep access token TTLs short (e.g., 5–10 minutes) AND either: 1) maintain a tiny Redis blocklist of revoked `jti` (JWT ID) claims with `EX` matching remaining token TTL, or 2) store a `tokenVersion` integer in Redis/user cache and verify `payload.tokenVersion === cachedVersion`—incrementing `tokenVersion` invalidates all active tokens for that user instantly.",
    keyTakeaway: "Combine short JWT lifetimes with a Redis `jti` denylist or `tokenVersion` check for instant session revocation."
  },
  {
    id: "mern-hard-083",
    number: 83,
    topic: "Security, Redis Caching & Scaling",
    question: "How do CSRF attacks work against cookie-authenticated Express APIs, and how do you defend against them?",
    answer:
      "If auth relies on cookies, a malicious third-party site can submit a hidden `<form>` or `fetch(..., { credentials: 'include' })` and the browser automatically attaches your session cookie. Defend with: 1) `SameSite=Lax` or `Strict`, 2) verifying `Origin`/`Referer` headers on state-changing requests (`POST`/`PUT`/`PATCH`/`DELETE`), and 3) CSRF tokens (Synchronizer Token or Double-Submit Cookie verified via `X-CSRF-Token` header).",
    keyTakeaway: "Pair `SameSite` cookies with custom-header CSRF tokens (`X-CSRF-Token`) or strict `Origin` checks on mutating endpoints."
  },
  {
    id: "mern-hard-084",
    number: 84,
    topic: "Security, Redis Caching & Scaling",
    question: "How does a Content Security Policy (CSP) with cryptographic nonces mitigate XSS in React apps?",
    answer:
      "XSS injects malicious `<script>` tags or event handlers into the page to steal tokens or call APIs. A strict CSP header (`default-src 'self'; script-src 'self' 'nonce-<random>'; object-src 'none'`) tells browsers to block inline scripts and unauthorized external script domains—so even if an HTML injection bug exists, injected `<script>` payloads refuse to execute.",
    code: `app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", (_req, res) => \`'nonce-\${res.locals.cspNonce}'\`],
    objectSrc: ["'none'"]
  }
}));`,
    language: "javascript",
    keyTakeaway: "A strict CSP (`script-src 'self'` or per-request nonces) stops injected XSS scripts from executing in the browser."
  },
  {
    id: "mern-hard-085",
    number: 85,
    topic: "Security, Redis Caching & Scaling",
    question: "What CORS misconfiguration allows any attacker website to steal authenticated user data?",
    answer:
      "Blindly reflecting `req.headers.origin` directly into `Access-Control-Allow-Origin` alongside `Access-Control-Allow-Credentials: true` (or trusting `origin === 'null'` from sandboxed iframes, or weak regexes like `/example\\.com/` matching `evil-example.com`) lets any malicious site make credentialed `fetch()` requests and read private JSON responses.",
    keyTakeaway: "Never reflect arbitrary `Origin` headers or trust `null` origins with `credentials: true`; compare exact origins against a strict `Set`."
  },
  {
    id: "mern-hard-086",
    number: 86,
    topic: "Security, Redis Caching & Scaling",
    question: "How does Server-Side Request Forgery (SSRF) happen in Node.js (e.g., URL preview or webhook tester), and how do you block it?",
    answer:
      "If Express accepts a user-provided URL and runs `fetch(req.body.url)`, an attacker can pass `http://169.254.169.254/latest/meta-data/` (cloud IAM credentials) or `http://127.0.0.1:27017` (internal MongoDB/Redis). Prevent SSRF by restricting schemes (`https:` only), resolving DNS **once**, blocking loopback/private/link-local IP CIDRs (`10.0.0.0/8`, `127.0.0.0/8`, `169.254.0.0/16`, `::1`), and disabling automatic HTTP redirects (`redirect: 'manual'`).",
    keyTakeaway: "Defend against SSRF by validating resolved IPs against private/link-local ranges and disabling unvalidated redirects."
  },
  {
    id: "mern-hard-087",
    number: 87,
    topic: "Security, Redis Caching & Scaling",
    question: "How does the Cache-Aside (Lazy Loading) pattern work with Redis and MongoDB?",
    answer:
      "On reads: Express checks Redis first (`redis.get(key)`). On a **cache hit**, return parsed JSON immediately (~1 ms). On a **cache miss**, query MongoDB, write the result into Redis with a TTL (`SET key val EX 300`), and return it. On writes/updates/deletes, update MongoDB and explicitly `DEL` (invalidate) the affected cache key so stale data isn't served until TTL expiry.",
    code: `const cacheKey = \`product:\${id}\`;
const cached = await redis.get(cacheKey);
if (cached) return res.json(JSON.parse(cached));

const product = await Product.findById(id).lean();
if (!product) return res.status(404).json({ error: "Not found" });

await redis.set(cacheKey, JSON.stringify(product), "EX", 300);
return res.json(product);`,
    language: "javascript",
    keyTakeaway: "Cache-aside checks Redis first, populates with a TTL on miss, and invalidates keys on writes."
  },
  {
    id: "mern-hard-088",
    number: 88,
    topic: "Security, Redis Caching & Scaling",
    question: "What is a Cache Stampede (Thundering Herd), and how do you prevent it?",
    answer:
      "When a heavily requested Redis key expires (or restarts cold), thousands of concurrent Express requests all get a cache miss simultaneously and hammer MongoDB with identical expensive queries, potentially crashing the DB. Mitigate with: 1) **singleflight / request coalescing** in-process + short Redis mutex lock (`SET lockKey 1 NX PX 5000`), 2) **jittered TTLs** so keys don't expire en masse, or 3) **stale-while-revalidate** background refresh.",
    keyTakeaway: "Prevent cache stampedes with singleflight/Redis NX locks, jittered TTLs, or background stale-while-revalidate."
  },
  {
    id: "mern-hard-089",
    number: 89,
    topic: "Security, Redis Caching & Scaling",
    question: "Why must you separate Redis instances (or eviction policies) for Caching vs Sessions/BullMQ queues?",
    answer:
      "A cache Redis uses `maxmemory-policy allkeys-lru` so Redis safely evicts old cached items when RAM fills up. If you store BullMQ jobs or user refresh tokens in the same `allkeys-lru` Redis, memory pressure silently evicts active jobs and logs users out! Use `noeviction` for BullMQ/sessions and `allkeys-lru` on a dedicated cache instance.",
    keyTakeaway: "Run queues/sessions on `noeviction` Redis and pure caches on `allkeys-lru` Redis so memory pressure never drops jobs."
  },
  {
    id: "mern-hard-090",
    number: 90,
    topic: "Security, Redis Caching & Scaling",
    question: "How do you implement an atomic distributed sliding-window or token-bucket rate limiter in Redis?",
    answer:
      "Using separate `GET` then `INCR` commands in Node suffers from race conditions under concurrency. Execute rate-limiting checks inside a **Redis Lua script** (`EVALSHA`)—for instance, using a Sorted Set (`ZREMRANGEBYSCORE`, `ZADD`, `ZCARD`, `PEXPIRE`) for sliding window or a Hash for token bucket—so Redis executes the check-and-increment atomically in a single step.",
    keyTakeaway: "Implement distributed Redis rate limiters with atomic Lua scripts (`EVALSHA`) to prevent check-then-act race conditions."
  },
  {
    id: "mern-hard-091",
    number: 91,
    topic: "Security, Redis Caching & Scaling",
    question: "How do Distributed Locks in Redis (`SET key token NX PX ttl`) work, and what are fencing tokens?",
    answer:
      "Acquire a lock with `SET lockKey randomToken NX PX 10000` (atomic set-if-not-exists with expiry). Release it **only** if the stored token still matches via a Lua script (`if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) end`), preventing Worker A (which paused for GC past TTL) from deleting Worker B's lock. For critical state writes, pass monotonically increasing **fencing tokens** so MongoDB rejects stale lock-holders.",
    code: `const UNLOCK_LUA = \`
if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("del", KEYS[1])
end
return 0\`;

const acquired = await redis.set(lockKey, token, "NX", "PX", 10_000);
// Later: await redis.eval(UNLOCK_LUA, 1, lockKey, token);`,
    language: "javascript",
    keyTakeaway: "Always pair `SET NX PX` locks with owner-verified Lua unlock scripts and fencing tokens for critical writes."
  },
  {
    id: "mern-hard-092",
    number: 92,
    topic: "Security, Redis Caching & Scaling",
    question: "How do you design Multi-Tenant data isolation in a MERN SaaS application?",
    answer:
      "Options range from **Shared Collection** (every document carries `tenantId`, leading every compound index `{ tenantId: 1, ... }`, enforced automatically via `AsyncLocalStorage` + Mongoose query hooks) to **Database-per-Tenant** (stronger logical isolation and per-tenant backups, higher connection/index overhead). Never rely solely on controller `if` checks—enforce `tenantId` in the data layer.",
    keyTakeaway: "Lead compound indexes with `tenantId` and inject tenant filters centrally at the data/hook layer to prevent cross-tenant leaks."
  },
  {
    id: "mern-hard-093",
    number: 93,
    topic: "Security, Redis Caching & Scaling",
    question: "What is Read-Your-Own-Writes inconsistency with caching or replicas, and how do you solve it?",
    answer:
      "If a user updates their profile and Express invalidates Redis (or writes to MongoDB primary) while a concurrent read hits a lagging secondary or stale cache, the user sees old data right after saving. Solve by updating/invalidating cache synchronously before responding `200`, routing post-write user reads to `primary`, or having React update client cache directly from the mutation's returned document.",
    keyTakeaway: "Return the updated document from mutations to update React cache immediately, and read from primary/fresh cache post-write."
  },
  {
    id: "mern-hard-094",
    number: 94,
    topic: "Security, Redis Caching & Scaling",
    question: "What security layers harden a production MongoDB Atlas / self-hosted deployment?",
    answer:
      "1) Enforce TLS/SSL for all client and intra-cluster connections. 2) Enable SCRAM-SHA-256 authentication with least-privilege DB roles (`readWrite` on only the app DB, never `root`/`dbAdminAnyDatabase`). 3) Disable public `0.0.0.0/0` network access—use VPC Peering / AWS PrivateLink or strict IP allowlists. 4) Enable encryption at rest (WiredTiger + KMS) and audit logging.",
    keyTakeaway: "Lock down MongoDB with VPC peering/private endpoints, TLS in transit, encryption at rest, and least-privilege DB users."
  },
  {
    id: "mern-hard-095",
    number: 95,
    topic: "Security, Redis Caching & Scaling",
    question: "How do Write-Through and Write-Behind caching differ from Cache-Aside?",
    answer:
      "In **Cache-Aside**, the app manages Redis and MongoDB separately. In **Write-Through**, writes go synchronously to cache and DB together—keeping cache warm and consistent at the cost of higher write latency. In **Write-Behind (Write-Back)**, writes acknowledge immediately in Redis and flush asynchronously to MongoDB via workers—maximizing write throughput for counters/analytics at the risk of data loss if Redis crashes before flushing.",
    keyTakeaway: "Write-through prioritizes read freshness; write-behind boosts high-volume write throughput (e.g., view counters) via async batch flushing."
  },
  {
    id: "mern-hard-096",
    number: 96,
    topic: "Security, Redis Caching & Scaling",
    question: "How do you prevent 'Cache Penetration' (repeated queries for non-existent IDs bypassing Redis and hitting MongoDB)?",
    answer:
      "Attackers or buggy clients requesting random non-existent IDs (`GET /api/products/nonexistent999`) miss Redis every time and hit MongoDB directly. Defend by: 1) validating ID format (`isValidObjectId`) before cache/DB lookup, 2) caching **negative/null markers** (`'__NULL__'`) with a short TTL (e.g., 30–60s), or 3) using a Redis **Bloom Filter** for massive keyspaces.",
    keyTakeaway: "Stop cache penetration by validating IDs early and caching short-TTL null sentinels for missing records."
  },
  {
    id: "mern-hard-097",
    number: 97,
    topic: "Security, Redis Caching & Scaling",
    question: "How do you handle `429 Too Many Requests` and `Retry-After` gracefully between Express and React?",
    answer:
      "Have Express rate limiters return `429` with standard `Retry-After` (seconds) and `RateLimit-Reset` headers. On the React client (e.g., TanStack Query `retryDelay`), read `Retry-After` to back off exponentially with jitter rather than hammering the API on fixed 100 ms retries, and surface clear cooldown feedback to the user.",
    keyTakeaway: "Emit `Retry-After` headers on `429` responses and honor them in client retry/backoff logic."
  },
  {
    id: "mern-hard-098",
    number: 98,
    topic: "Security, Redis Caching & Scaling",
    question: "What is Cache-Control `stale-while-revalidate` and `Vary`, and how do CDNs interact with Express APIs?",
    answer:
      "For public read-heavy GET endpoints (e.g., catalog listings), `Cache-Control: public, max-age=60, stale-while-revalidate=300` lets CDNs serve cached JSON instantly for 60s and serve stale data for up to 300s while refreshing asynchronously in the background. Always include `Vary: Origin, Accept-Encoding` (never cache `Authorization`-dependent payloads as `public`!).",
    keyTakeaway: "Use `stale-while-revalidate` + accurate `Vary` headers only for non-personalized public endpoints."
  },
  {
    id: "mern-hard-099",
    number: 99,
    topic: "Security, Redis Caching & Scaling",
    question: "How do you prevent `$where` and `$function` JavaScript execution attacks in MongoDB?",
    answer:
      "`$where` and `$function` execute arbitrary JavaScript inside MongoDB's server engine, creating both severe injection vulnerabilities and full collection-scan performance killers. Disable server-side scripting in `mongod.conf` (`security.javascriptEnabled: false` if unused) and never pass user input into aggregation/query operator keys.",
    keyTakeaway: "Disable server-side JS (`javascriptEnabled: false`) when unneeded and sanitize/validate all filter inputs via Zod."
  },
  {
    id: "mern-hard-100",
    number: 100,
    topic: "Security, Redis Caching & Scaling",
    question: "How do you design tamper-evident audit logs for sensitive actions in a MERN enterprise system?",
    answer:
      "Record immutable append-only audit events (`actorId`, `action`, `resourceId`, `ip`, `timestamp`, `diff`) via an append-only DB user (`insert` only, no `update`/`delete` privileges), optionally chain each entry with a cryptographic SHA-256 hash of `prevHash + payload` (or ship logs immediately to immutable WORM storage like S3 Object Lock).",
    keyTakeaway: "Enforce append-only DB permissions and hash-chaining or WORM storage so compromised app servers cannot erase audit trails."
  },
  {
    id: "mern-hard-101",
    number: 101,
    topic: "Security, Redis Caching & Scaling",
    question: "How do Blue-Green and Canary deployments reduce risk for MERN API releases?",
    answer:
      "**Blue-Green** keeps two identical production environments (`Blue` live, `Green` new), runs smoke tests on `Green`, and flips load balancer traffic atomically—allowing instant rollback. **Canary** shifts a small slice (e.g., 5% of traffic) to the new version while monitoring error rates, p99 latency, and MongoDB metrics before rolling out to 100%. Both require backward-compatible API/DB schemas.",
    keyTakeaway: "Canary and Blue-Green rollouts pair progressive/instant traffic shifting with backward-compatible MongoDB schemas for safe releases."
  },
  {
    id: "mern-hard-102",
    number: 102,
    topic: "Security, Redis Caching & Scaling",
    question: "What are RED metrics and USE metrics when observing a production MERN stack?",
    answer:
      "**RED** (Rate, Errors, Duration) measures request-driven services like Express routes (`http_requests_total`, `5xx` error rate, p50/p95/p99 latency histograms). **USE** (Utilization, Saturation, Errors) measures infrastructure resources: Node event loop utilization, MongoDB WiredTiger cache/connection pool saturation, Redis memory usage, and container CPU/RAM.",
    keyTakeaway: "Monitor RED metrics on Express endpoints and USE metrics on Node event loop, MongoDB pools, and Redis memory."
  },
  {
    id: "mern-hard-103",
    number: 103,
    topic: "Security, Redis Caching & Scaling",
    question: "How does MongoDB Atlas Vector Search / Hybrid Search work in modern MERN AI applications?",
    answer:
      "MongoDB Atlas stores vector embeddings (e.g., 1536-dim float arrays generated from text) alongside operational document fields and builds HNSW (Hierarchical Navigable Small World) vector indexes (`$vectorSearch` aggregation stage). This allows MERN apps to combine semantic similarity search with pre-filtering (`tenantId`, `category`) in one database without syncing a separate vector DB.",
    keyTakeaway: "`$vectorSearch` with HNSW indexes lets MERN apps run pre-filtered semantic AI search directly inside MongoDB Atlas."
  },
  {
    id: "mern-hard-104",
    number: 104,
    topic: "Security, Redis Caching & Scaling",
    question: "How do you protect Express endpoints against GraphQL/REST deep-JSON nesting and huge array DoS attacks?",
    answer:
      "Tighten `express.json({ limit: '100kb' })`, enforce strict Zod `.max()` bounds on array lengths and string sizes (e.g., `items: z.array(...).max(100)`), cap pagination `limit` server-side (`Math.min(requestedLimit, 100)`), and reject deeply nested JSON objects before expensive validation or database writes execute.",
    keyTakeaway: "Bound payload byte size, array lengths, pagination page sizes, and JSON nesting depth at the API edge."
  },
  {
    id: "mern-hard-105",
    number: 105,
    topic: "Security, Redis Caching & Scaling",
    question: "Walk through architecting a high-throughput, resilient MERN system handling 10,000+ req/sec.",
    answer:
      "1) **Edge/CDN**: serve static React bundles + public `stale-while-revalidate` responses at CDN; enforce WAF & rate limits. 2) **Stateless Express Tier**: run horizontally scaled Node pods with `keepAliveTimeout > ALB`, graceful `SIGTERM` shutdown, Zod validation, and OpenTelemetry tracing. 3) **Caching & Queues**: Redis (`allkeys-lru`) cache-aside with stampede locks for hot reads, plus separate `noeviction` Redis + BullMQ workers for async jobs and Socket.IO pub/sub. 4) **MongoDB**: replica set/sharded cluster with ESR compound/partial indexes, `.lean()` + `.maxTimeMS()`, cursor pagination, and `w: 'majority'` transactions where ACID guarantees are required.",
    keyTakeaway: "High-scale MERN pairs CDN edge caching, stateless horizontally scaled Express pods, isolated Redis cache/queues, and ESR-indexed MongoDB."
  },
  {
    id: "mern-hard-106",
    number: 106,
    topic: "System Design & Architecture",
    question: "How would you design the database schema for a high-traffic social media platform?",
    answer: "Separate core entities cleanly: **Users** (indexed username/email), **Posts** (authorId, content, counters for likes/comments), **Comments** (postId + createdAt index for cursor pagination), **Likes** (unique compound `{ postId, userId }` to prevent duplicate likes), **Follows** (`{ followerId, followeeId }` indexed both directions), and **Notifications** (recipientId + read + createdAt). Use fan-out-on-write or hybrid feeds in Redis for celebrity vs normal users.",
    language: "javascript",
    keyTakeaway: "Model unique composite keys for likes/follows, pre-compute counters, and paginate feeds/comments with cursor indexes."
  },
  {
    id: "mern-hard-107",
    number: 107,
    topic: "System Design & Architecture",
    question: "How do you safely refactor a monolithic MERN backend into microservices?",
    answer: "1) Identify **bounded contexts** (Auth, Billing, Orders, Notifications). 2) Introduce an **API Gateway** (Strangler Fig pattern) to route traffic incrementally. 3) Extract one domain service at a time with its **own isolated database** (no shared cross-service DB tables!). 4) Replace in-process calls with synchronous REST/gRPC or async message queues (Outbox pattern) and add distributed tracing.",
    language: "javascript",
    keyTakeaway: "Extract bounded contexts incrementally via the Strangler Fig pattern with database-per-service isolation."
  },
  {
    id: "mern-hard-108",
    number: 108,
    topic: "API Design & Versioning",
    question: "What are the main REST API versioning strategies, and how do you handle backward compatibility?",
    answer: "Common strategies include **URI versioning** (`/api/v1/users`, easiest to cache/debug), **Header versioning** (`Accept: application/vnd.app.v1+json`), and **Query parameter** (`?version=1`). Pair versioning with additive-only non-breaking changes, `Deprecation`/`Sunset` headers, feature flags, and clear migration windows.",
    language: "javascript",
    keyTakeaway: "Prefer additive non-breaking changes first; when breaking changes are unavoidable, use `/api/v1/` URI versioning with deprecation notices."
  },
  {
    id: "mern-hard-109",
    number: 109,
    topic: "Real-Time Architecture",
    question: "How do GraphQL Subscriptions compare to raw WebSockets or Socket.IO?",
    answer: "Raw **WebSockets / Socket.IO** operate at the transport/messaging protocol layer for arbitrary low-latency bidirectional events (chat, multiplayer state, presence). **GraphQL Subscriptions** run *over* WebSockets as a typed schema operation (`subscription { messageAdded { id text } }`), integrating real-time updates directly with Apollo/Relay caches.",
    language: "javascript",
    keyTakeaway: "WebSockets provide general transport; GraphQL Subscriptions layer typed query selection and client cache integration on top."
  },
  {
    id: "mern-hard-110",
    number: 110,
    topic: "Data Consistency",
    question: "What is the difference between Optimistic and Pessimistic Concurrency Control?",
    answer: "**Optimistic concurrency** assumes conflicts are rare: it reads a `version` (`__v`) or timestamp and updates conditionally (`WHERE _id = id AND __v = v`), retrying or returning `409 Conflict` if someone else modified the record first. **Pessimistic concurrency** locks the row/document upfront (`SELECT ... FOR UPDATE`) to block concurrent writers until commit.",
    code: `const res = await Order.updateOne(
  { _id: orderId, __v: expectedVersion },
  { $set: { status: "PAID" }, $inc: { __v: 1 } }
);
if (res.modifiedCount === 0) throw new Error("409 Conflict: stale version");`,
    language: "javascript",
    keyTakeaway: "Optimistic locking with version fields avoids holding DB locks across network round-trips."
  },
  {
    id: "mern-hard-111",
    number: 111,
    topic: "Product & Experimentation",
    question: "How do you architect A/B testing safely across a React frontend and Node.js backend?",
    answer: "Assign users deterministically via a hash of `userId + experimentId` (stored in a sticky cookie/profile so users never flicker between A and B), expose assignments via feature flags, track conversion events cleanly, and validate sample size/statistical significance before shipping the winner.",
    language: "javascript",
    keyTakeaway: "Use deterministic user hashing + sticky assignment so users stay in one experiment bucket across sessions."
  },
  {
    id: "mern-hard-112",
    number: 112,
    topic: "Software Craft",
    question: "How do SOLID and DRY principles apply to modern JavaScript/MERN architecture?",
    answer: "**DRY** avoids duplicating business rules so changes happen in one place (without over-abstracting unrelated code). **SOLID** guides modular design: Single Responsibility (controllers vs services), Open/Closed (pluggable Express middleware/strategies), Liskov & Interface Segregation (small focused contracts), and Dependency Inversion (services accept repository/mailer abstractions for easy testing).",
    language: "javascript",
    keyTakeaway: "Apply Dependency Inversion and Single Responsibility in Node services to keep business logic decoupled and testable."
  },
  {
    id: "mern-hard-113",
    number: 113,
    topic: "Incident & Engineering Scenarios",
    question: "Scenario: How should you handle a critical production outage in a MERN application?",
    answer: "1) **Triage & Mitigate**: assess blast radius via error/latency dashboards; roll back bad deploy or toggle feature flag immediately to restore service before root-causing. 2) **Communicate**: update stakeholders/status page clearly. 3) **Root Cause & Fix**: reproduce in staging, write regression tests, deploy fix. 4) **Blameless Postmortem**: document timeline and add monitors/guardrails.",
    language: "javascript",
    keyTakeaway: "Restore customer service first (rollback/feature-flag), then perform root-cause analysis and blameless postmortem prevention."
  },
  {
    id: "mern-hard-114",
    number: 114,
    topic: "Incident & Engineering Scenarios",
    question: "Scenario: How do you explain complex technical debt or architecture tradeoffs to non-technical stakeholders?",
    answer: "Translate technical causes into business impact: frame database indexing, test coverage, or monolith refactoring in terms of **customer latency, outage risk, feature delivery velocity, and cloud cost**—and present clear options with timelines rather than jargon.",
    language: "javascript",
    keyTakeaway: "Frame architectural tradeoffs around user experience, risk reduction, cost, and delivery speed."
  },
  {
    id: "mern-hard-115",
    number: 115,
    topic: "Observability & Metrics",
    question: "What key technical and product metrics should you monitor on a full-stack web application dashboard?",
    answer: "Combine **Application/Infra** metrics (p95/p99 latency, throughput RPS, 4xx/5xx error rate, Node event-loop lag, DB query duration, MTTR) with **Frontend/User** metrics (LCP, INP, CLS, JS error rate) and **Product** metrics (conversion rate, retention, funnel drop-off).",
    language: "javascript",
    keyTakeaway: "Pair backend RED/USE telemetry with frontend Core Web Vitals and product funnel metrics."
  }
];

