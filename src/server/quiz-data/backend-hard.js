export const MCQS = [
  {
    id: "backend-hard-mcq-001",
    number: 1,
    refQuestionId: "backend-hard-001",
    topic: "Distributed Systems & Consensus",
    question: "Why does Brewer's CAP theorem imply real distributed systems cannot be 'CA'?",
    options: [
      "Network partitions (P) are inevitable in real networks, so a partitioned cluster must choose between linearizable Consistency (CP) or Availability (AP)",
      "Databases cannot store both columns and arrays",
      "Availability requires UDP rather than TCP",
      "Consistency forbids replication"
    ],
    correctIndex: 0,
    explanation: "Because network partitions cannot be prevented in distributed systems, when a partition hits you must either reject requests on the isolated side (CP) or serve potentially stale responses (AP)."
  },
  {
    id: "backend-hard-mcq-002",
    number: 2,
    refQuestionId: "backend-hard-002",
    topic: "Distributed Systems & Consensus",
    question: "In the **PACELC** theorem, what trade-off does the `ELC` half describe when the network is completely healthy (no partition)?",
    options: [
      "Encryption vs Load Balancing",
      "Latency vs Consistency (e.g., async fast reads/writes vs synchronous replica agreement)",
      "Event Sourcing vs CRUD",
      "Errors vs CPU utilization"
    ],
    correctIndex: 1,
    explanation: "PACELC adds 'Else, choose between Latency (L) and Consistency (C)' during normal operation—explaining why systems like Cassandra (PA/EL) differ from Spanner (PC/EC)."
  },
  {
    id: "backend-hard-mcq-003",
    number: 3,
    refQuestionId: "backend-hard-004",
    topic: "Distributed Systems & Consensus",
    question: "A Dynamo-style cluster has `N = 5` replicas. To guarantee read/write quorum overlap (`W + R > N`) while prioritizing ultra-fast writes (`W = 2`), what minimum `R` is required?",
    code: `function hasQuorumOverlap(N, W, R) {
  return W + R > N;
}`,
    language: "javascript",
    options: [
      "`R = 2`",
      "`R = 3`",
      "`R = 4`",
      "`R = 1`"
    ],
    correctIndex: 2,
    explanation: "With `N = 5` and `W = 2`, `W + R > 5` requires `R >= 4` (`2 + 4 = 6 > 5`) so at least one replica in the read set holds the latest write."
  },
  {
    id: "backend-hard-mcq-004",
    number: 4,
    refQuestionId: "backend-hard-005",
    topic: "Distributed Systems & Consensus",
    question: "Why is using `Date.now()` from app servers for Last-Write-Wins (LWW) conflict resolution unsafe in distributed databases?",
    options: [
      "`Date.now()` returns strings instead of integers",
      "JSON strips timestamps during network transfer",
      "CPUs pause `Date.now()` during TCP handshakes",
      "Server wall clocks drift and NTP steps can jump backwards, letting an earlier event with a faster clock overwrite a genuinely newer write"
    ],
    correctIndex: 3,
    explanation: "Physical clock skew causes causality inversions under LWW; distributed systems use Lamport clocks, Vector clocks, or Hybrid Logical Clocks."
  },
  {
    id: "backend-hard-mcq-005",
    number: 5,
    refQuestionId: "backend-hard-006",
    topic: "Distributed Systems & Consensus",
    question: "Two replicas hold Vector Clocks `V1 = {A: 3, B: 1}` and `V2 = {A: 2, B: 2}` for the same key. What relationship do `V1` and `V2` represent?",
    options: [
      "A true concurrent conflict (neither dominates the other across all counters), so siblings must be merged",
      "`V1` causally happened strictly after `V2`",
      "`V2` causally happened strictly after `V1`",
      "`V1` and `V2` are identical"
    ],
    correctIndex: 0,
    explanation: "`V1` has higher `A` (`3 > 2`) while `V2` has higher `B` (`2 > 1`)—neither dominates, proving concurrent conflicting writes."
  },
  {
    id: "backend-hard-mcq-006",
    number: 6,
    refQuestionId: "backend-hard-007",
    topic: "Distributed Systems & Consensus",
    question: "Why do Raft/ZooKeeper clusters almost always use an odd number of nodes like 3 or 5 instead of 4?",
    options: [
      "Even numbers cause consistent hashing collisions",
      "A 4-node cluster needs quorum 3 (tolerating only 1 failure—identical to 3 nodes) while paying higher replication overhead",
      "Raft refuses to start with 4 IP addresses",
      "Odd clusters double read throughput"
    ],
    correctIndex: 1,
    explanation: "Majority quorum is `floor(N/2) + 1`: for `N=3`, quorum=2 (1 failure tolerated); for `N=4`, quorum=3 (still only 1 failure tolerated)."
  },
  {
    id: "backend-hard-mcq-007",
    number: 7,
    refQuestionId: "backend-hard-008",
    topic: "Distributed Systems & Consensus",
    question: "In a 5-node Raft cluster partitioned into 2 nodes (including the old leader) and 3 nodes, what happens?",
    options: [
      "Both sides elect leaders and accept writes simultaneously (split-brain)",
      "All 5 nodes shut down permanently",
      "The 3-node majority elects a new leader and accepts writes; the 2-node old leader loses quorum and steps down/cannot commit",
      "The 2-node side takes over because it holds the old leader"
    ],
    correctIndex: 2,
    explanation: "Because commits require a majority (`3 of 5`), only the 3-node partition can elect a leader and commit log entries, preventing split-brain."
  },
  {
    id: "backend-hard-mcq-008",
    number: 8,
    refQuestionId: "backend-hard-009",
    topic: "Distributed Systems & Consensus",
    question: "Which mathematical properties allow **CRDTs** to converge to identical state across disconnected replicas without central coordination?",
    options: [
      "Two-phase locking and strict serializability",
      "Single-leader WAL streaming",
      "SHA-256 encryption",
      "Associative, commutative, and idempotent merge operations"
    ],
    correctIndex: 3,
    explanation: "Because CRDT merges are associative, commutative, and idempotent, state updates can arrive in any order or multiple times and still converge identically."
  },
  {
    id: "backend-hard-mcq-009",
    number: 9,
    refQuestionId: "backend-hard-011",
    topic: "Distributed Systems & Consensus",
    question: "Why is **Two-Phase Commit (2PC)** widely avoided across independent microservices?",
    options: [
      "2PC is blocking: if the coordinator crashes after Prepare, participants hold locks indefinitely, coupling availability across all services",
      "2PC only works on NoSQL databases",
      "2PC cannot roll back local SQL transactions",
      "2PC requires GraphQL subscriptions"
    ],
    correctIndex: 0,
    explanation: "2PC locks resources across services during the Prepare->Commit window and blocks if the coordinator dies mid-protocol; Sagas avoid distributed locks."
  },
  {
    id: "backend-hard-mcq-010",
    number: 10,
    refQuestionId: "backend-hard-013",
    topic: "Distributed Systems & Consensus",
    question: "In Dynamo/Cassandra-style stores, how do **Merkle Trees** optimize background Anti-Entropy synchronization between replicas?",
    options: [
      "They delete old rows automatically",
      "Comparing tree root/branch hashes identifies only the divergent key ranges in `O(log N)` messages instead of transferring all data",
      "They compress JSON payloads with Brotli",
      "They elect the cluster leader"
    ],
    correctIndex: 1,
    explanation: "If two replicas' Merkle tree roots match, their key ranges are identical; differing hashes pinpoint exact divergent leaf ranges cleanly."
  },
  {
    id: "backend-hard-mcq-011",
    number: 11,
    refQuestionId: "backend-hard-017",
    topic: "Consistent Hashing & Sharding",
    question: "A distributed cache uses `shard = hash(key) % 4`. When you scale out from `4` nodes to `5` nodes, roughly what percentage of keys remap to different nodes?",
    options: [
      "~20% (`1/5`)",
      "0% (none move)",
      "~80%+ (nearly the entire keyspace reshuffles, causing a massive cache miss storm)",
      "Exactly 50%"
    ],
    correctIndex: 2,
    explanation: "Changing the modulus from 4 to 5 alters `hash(key) % N` for almost every key; Consistent Hashing keeps movement near `1/N` (~20%)."
  },
  {
    id: "backend-hard-mcq-012",
    number: 12,
    refQuestionId: "backend-hard-018",
    topic: "Consistent Hashing & Sharding",
    question: "What problem do **Virtual Nodes (vnodes)** fix on a Consistent Hashing ring?",
    options: [
      "They disable hash collisions",
      "They encrypt keys on the ring",
      "They convert hash sharding into range sharding",
      "They eliminate uneven ring skew and spread recovery traffic across all surviving nodes instead of overloading one neighbor when a node fails"
    ],
    correctIndex: 3,
    explanation: "Placing 100+ virtual tokens per physical host evens out key ownership and distributes failover load uniformly across the cluster."
  },
  {
    id: "backend-hard-mcq-013",
    number: 13,
    refQuestionId: "backend-hard-020",
    topic: "Consistent Hashing & Sharding",
    question: "You shard a multi-tenant B2B orders table across 16 PostgreSQL instances. Which shard key causes a severe **write hotspot** where 100% of new inserts hit a single shard?",
    options: [
      "`created_at` (monotonic timestamp / date)",
      "`tenant_id` (high-cardinality customer UUID)",
      "`order_id` (hashed UUIDv4)",
      "`user_id` (hashed)"
    ],
    correctIndex: 0,
    explanation: "Range-sharding or routing by current timestamp funnels all concurrent `NOW()` inserts onto whichever shard owns the latest time bucket."
  },
  {
    id: "backend-hard-mcq-014",
    number: 14,
    refQuestionId: "backend-hard-021",
    topic: "Consistent Hashing & Sharding",
    question: "A `users` table is sharded by `user_id`, and a query runs `SELECT * FROM users WHERE email = $1`. What performance issue occurs?",
    options: [
      "Deadlock on primary key",
      "Scatter-gather: the router must query ALL shards in parallel and wait for the slowest shard (`p99` blowup)",
      "PostgreSQL automatically moves the row to shard 0",
      "The query runs in `O(1)` on one shard"
    ],
    correctIndex: 1,
    explanation: "Queries lacking the shard key must broadcast across every shard; maintain a separate lookup index (`email -> user_id, shard_id`) to avoid scatter-gather."
  },
  {
    id: "backend-hard-mcq-015",
    number: 15,
    refQuestionId: "backend-hard-022",
    topic: "Consistent Hashing & Sharding",
    question: "One massive enterprise tenant generates 50x more writes than all other tenants combined on a `tenant_id`-sharded cluster. How do you prevent it from melting its single shard?",
    options: [
      "Switch from UUIDs to `created_at`",
      "Remove all B-Tree indexes",
      "Isolate whale tenants to dedicated shards or use salted compound shard keys (`tenant_id + hash(entity_id) % K`)",
      "Run `VACUUM FULL` every minute"
    ],
    correctIndex: 2,
    explanation: "Salted sub-shard keys (`tenant_id#0..K-1`) or dedicated tenant shards break up single-shard bottlenecks."
  },
  {
    id: "backend-hard-mcq-016",
    number: 16,
    refQuestionId: "backend-hard-026",
    topic: "Consistent Hashing & Sharding",
    question: "How does a 64-bit **Snowflake ID** avoid both cross-node ID coordination AND random B-Tree page fragmentation?",
    options: [
      "It asks a central PostgreSQL sequence on every insert",
      "It hashes the user's email with SHA-256",
      "It uses random 128-bit UUIDv4 strings",
      "It puts a millisecond timestamp in the high bits (preserving k-sorted insert locality) plus unique worker ID + per-ms sequence bits"
    ],
    correctIndex: 3,
    explanation: "Leading timestamp bits keep inserts monotonically ordered for B-Trees while embedded worker IDs let every node mint unique IDs locally."
  },
  {
    id: "backend-hard-mcq-017",
    number: 17,
    refQuestionId: "backend-hard-027",
    topic: "Consistent Hashing & Sharding",
    question: "In Redis Cluster, why would `MGET {user:42}:profile {user:42}:settings` succeed while `MGET user:42:profile user:42:settings` can fail with `CROSSSLOT`?",
    options: [
      "Brace hash tags `{user:42}` tell Redis Cluster to hash only `user:42`, forcing both keys into the exact same hash slot",
      "Braces disable key expiration",
      "Redis Cluster only allows braces in `GET` commands",
      "Colons outside braces are illegal in Redis"
    ],
    correctIndex: 0,
    explanation: "Multi-key commands and Lua scripts in Redis Cluster require all keys to reside in the same hash slot (`CRC16 % 16384`), achieved via `{tag}`."
  },
  {
    id: "backend-hard-mcq-018",
    number: 18,
    refQuestionId: "backend-hard-031",
    topic: "Message Queues & Streaming",
    question: "How does Apache Kafka fundamentally differ from RabbitMQ in message retention and multi-consumer reads?",
    options: [
      "Kafka deletes every message immediately on first ACK",
      "Kafka persists an append-only partitioned log for a retention window, allowing independent consumer groups to read and replay offsets at their own pace",
      "RabbitMQ cannot route messages by topic",
      "Kafka only supports single-consumer FIFO queues"
    ],
    correctIndex: 1,
    explanation: "Kafka acts as a durable commit log where multiple consumer groups track independent offsets and can replay history."
  },
  {
    id: "backend-hard-mcq-019",
    number: 19,
    refQuestionId: "backend-hard-032",
    topic: "Message Queues & Streaming",
    question: "A Kafka topic has `6` partitions. You deploy `10` instances of a microservice inside the **same** consumer group. How many instances actively consume messages?",
    options: [
      "All 10 instances share the 6 partitions evenly",
      "Only 1 leader instance consumes all 6 partitions",
      "At most 6 instances consume (1 partition per consumer max); 4 instances sit completely idle as standbys",
      "Kafka automatically splits the topic into 10 partitions"
    ],
    correctIndex: 2,
    explanation: "Inside one Kafka Consumer Group, each partition is owned by at most one consumer instance, so `consumers > partitions` leaves extras idle."
  },
  {
    id: "backend-hard-mcq-020",
    number: 20,
    refQuestionId: "backend-hard-034",
    topic: "Message Queues & Streaming",
    question: "In this consumer handler, what happens when a malformed poison-pill message fails on attempt 3?",
    code: `try {
  await handleEvent(msg.payload);
} catch (err) {
  if (msg.attempt >= maxRetries) {
    await dlqProducer.send({ payload: msg.payload, error: err.message });
    return;
  }
  throw err;
}`,
    language: "javascript",
    options: [
      "The partition stays blocked forever retrying that message",
      "The message is silently dropped with zero audit trail",
      "Kafka deletes the entire topic",
      "The poison pill is routed to the Dead-Letter Queue (DLQ) and the main offset commits so healthy traffic continues flowing"
    ],
    correctIndex: 3,
    explanation: "Moving permanently failing messages to a DLQ prevents head-of-line stalls while preserving the payload and error for inspection/replay."
  },
  {
    id: "backend-hard-mcq-021",
    number: 21,
    refQuestionId: "backend-hard-035",
    topic: "Message Queues & Streaming",
    question: "Your Kafka consumer takes 7 minutes to process a batch while `max.poll.interval.ms` is 5 minutes. What happens?",
    options: [
      "The coordinator assumes the consumer died, kicks it out of the group, triggers a rebalance, and another consumer re-processes the uncommitted batch",
      "Kafka automatically extends `max.poll.interval.ms` to 10 minutes",
      "The consumer crashes with OOM",
      "The broker deletes the uncommitted messages"
    ],
    correctIndex: 0,
    explanation: "Failing to call `poll()` within `max.poll.interval.ms` triggers a consumer group rebalance and duplicate reprocessing; shrink `max.poll.records` or offload work."
  },
  {
    id: "backend-hard-mcq-022",
    number: 22,
    refQuestionId: "backend-hard-036",
    topic: "Message Queues & Streaming",
    question: "An SQS queue has `VisibilityTimeout = 30s`, but a worker takes `45s` to finish a heavy job before calling `deleteMessage`. What happens at `t = 31s`?",
    options: [
      "SQS cancels the first worker's TCP socket",
      "The message becomes visible again and a second worker starts processing the exact same job concurrently!",
      "SQS moves the message to the DLQ immediately",
      "SQS extends the timeout to 60s automatically"
    ],
    correctIndex: 1,
    explanation: "Expired `VisibilityTimeout` causes duplicate concurrent execution; send visibility heartbeat extensions or ensure timeouts exceed max processing time + idempotency."
  },
  {
    id: "backend-hard-mcq-023",
    number: 23,
    refQuestionId: "backend-hard-038",
    topic: "Message Queues & Streaming",
    question: "When is a Kafka **Log-Compacted** topic (`cleanup.policy=compact`) the right tool?",
    options: [
      "When you want to delete all logs strictly older than 24 hours",
      "When messages have no keys",
      "When you want Kafka to retain the latest state per key indefinitely (e.g., CDC table snapshots or rebuilding service state)",
      "When you want FIFO cross-partition ordering"
    ],
    correctIndex: 2,
    explanation: "Compaction retains the most recent value for every key (until a `null` tombstone deletes it), turning the topic into a durable changelog snapshot."
  },
  {
    id: "backend-hard-mcq-024",
    number: 24,
    refQuestionId: "backend-hard-040",
    topic: "Message Queues & Streaming",
    question: "Which Kafka producer + broker configuration prevents losing an acknowledged message if the partition leader broker crashes immediately after ACK?",
    options: [
      "`acks=0` with `replication.factor=1`",
      "`acks=1` with `replication.factor=3`",
      "`acks=1` with `min.insync.replicas=1`",
      "`acks=all` paired with `replication.factor=3` and `min.insync.replicas=2`"
    ],
    correctIndex: 3,
    explanation: "`acks=all` waits for all in-sync replicas (at least 2 of 3) to persist the record before acknowledging, surviving a sudden leader loss."
  },
  {
    id: "backend-hard-mcq-025",
    number: 25,
    refQuestionId: "backend-hard-047",
    topic: "Distributed Transactions & Sagas",
    question: "Why does writing to PostgreSQL and then calling `await kafka.send(...)` outside a transactional outbox cause silent inconsistency?",
    code: `await db.orders.insert(order);
await kafka.send({ topic: "orders", value: order }); // What if this fails or process crashes right here?`,
    language: "javascript",
    options: [
      "If the process crashes or Kafka is unreachable after the DB commit, the order exists in Postgres with no event ever published (and publishing first risks ghost events on DB rollback)",
      "Kafka cannot serialize SQL objects",
      "`await` cannot run sequentially on two different clients",
      "PostgreSQL automatically rolls back if `kafka.send` fails"
    ],
    correctIndex: 0,
    explanation: "Two separate network systems cannot share a single atomic commit without a pattern like the Transactional Outbox or CDC."
  },
  {
    id: "backend-hard-mcq-026",
    number: 26,
    refQuestionId: "backend-hard-048",
    topic: "Distributed Transactions & Sagas",
    question: "How does the **Transactional Outbox** pattern guarantee an event will be published if and only if the business DB write commits?",
    options: [
      "It wraps PostgreSQL and Kafka in a 2PC lock",
      "It inserts the business record AND an `outbox_events` row in the exact same local ACID DB transaction, then a relay/CDC worker publishes outbox rows asynchronously",
      "It writes to Kafka first and deletes from Kafka on SQL rollback",
      "It disables ACID durability"
    ],
    correctIndex: 1,
    explanation: "Putting business mutation and outbox event insertion in one local ACID transaction makes them atomic; the relay ensures at-least-once broker delivery."
  },
  {
    id: "backend-hard-mcq-027",
    number: 27,
    refQuestionId: "backend-hard-049",
    topic: "Distributed Transactions & Sagas",
    question: "Why do teams replace an outbox polling worker with **Debezium WAL-based CDC** at high throughput?",
    options: [
      "Debezium eliminates the need for Kafka",
      "Debezium runs `DELETE` faster inside `SELECT`",
      "Debezium tails committed WAL/binlog entries asynchronously with near-zero query load on primary OLTP tables and sub-second latency",
      "Polling workers cannot read JSON columns"
    ],
    correctIndex: 2,
    explanation: "Tailing the database WAL avoids continuous polling `SELECT` load on hot OLTP tables while preserving strict commit ordering."
  },
  {
    id: "backend-hard-mcq-028",
    number: 28,
    refQuestionId: "backend-hard-051",
    topic: "Distributed Transactions & Sagas",
    question: "In a 6-step Saga spanning Payment, Inventory, Fraud, Loyalty, Shipping, and Notifications, why is **Orchestration** generally favored over pure **Choreography**?",
    options: [
      "Orchestration uses 2PC locks across all 6 services",
      "Choreography cannot emit events to Kafka",
      "Orchestration removes all network hops",
      "An orchestrator centralizes workflow state, timeouts, and compensation sequencing in one place instead of scattering implicit logic across 6 event-reacting services"
    ],
    correctIndex: 3,
    explanation: "Choreography shines for 2–3 simple decoupled steps, whereas complex multi-step Sagas become hard to trace and reason about without an explicit orchestrator."
  },
  {
    id: "backend-hard-mcq-029",
    number: 29,
    refQuestionId: "backend-hard-052",
    topic: "Distributed Transactions & Sagas",
    question: "Why do Sagas use **Semantic Locks** (e.g., setting `order.status = 'PENDING_PAYMENT'`) between local step commits?",
    options: [
      "Because Sagas lack cross-service Isolation (ACD without I), so intermediate committed states must be flagged as tentative to other concurrent readers/writers",
      "To lock all PostgreSQL tables globally",
      "To encrypt database rows at rest",
      "To bypass idempotency checks"
    ],
    correctIndex: 0,
    explanation: "Explicit pending states prevent concurrent workflows from acting on unconfirmed Saga resources as if they were finalized."
  },
  {
    id: "backend-hard-mcq-030",
    number: 30,
    refQuestionId: "backend-hard-058",
    topic: "Distributed Transactions & Sagas",
    question: "When pairing Transactional Outbox with **Debezium WAL CDC**, what clever trick keeps the `outbox_events` table at 0 rows with zero `VACUUM` bloat?",
    options: [
      "Disable WAL logging on `outbox_events`",
      "Insert into `outbox_events` and immediately `DELETE` the row inside the same transaction—the `INSERT` still streams from the WAL while the table stays empty",
      "Store events in `localStorage`",
      "Use `TRUNCATE` after every single request"
    ],
    correctIndex: 1,
    explanation: "Because Debezium reads the WAL stream rather than querying the table, an insert-then-delete inside the transaction emits the event while leaving zero live rows."
  },
  {
    id: "backend-hard-mcq-031",
    number: 31,
    refQuestionId: "backend-hard-059",
    topic: "Resilience & Fault Tolerance",
    question: "In this Circuit Breaker class, when `state === \"OPEN\"` and `Date.now() >= this.nextAttempt`, what happens on the next call?",
    code: `if (this.state === "OPEN") {
  if (Date.now() < this.nextAttempt) throw new Error("Circuit OPEN: fast-fail");
  this.state = "HALF_OPEN";
}`,
    language: "javascript",
    options: [
      "It immediately resets `state = \"CLOSED\"` before calling `fn()`",
      "It blocks forever",
      "It transitions to `HALF_OPEN` and allows a probe `fn()` call—closing on success or tripping back to `OPEN` if it fails",
      "It deletes `this.failures` and retries 10 times"
    ],
    correctIndex: 2,
    explanation: "`HALF_OPEN` acts as a controlled recovery probe after cooldown: success closes the circuit, failure re-opens it immediately."
  },
  {
    id: "backend-hard-mcq-032",
    number: 32,
    refQuestionId: "backend-hard-060",
    topic: "Resilience & Fault Tolerance",
    question: "Why does `getRetryDelayMs` multiply by `Math.random()` (Full Jitter) instead of returning deterministic `baseMs * 2 ** attempt`?",
    code: `function getRetryDelayMs(attempt, baseMs = 200, capMs = 10_000) {
  const exp = Math.min(capMs, baseMs * 2 ** attempt);
  return Math.floor(Math.random() * exp);
}`,
    language: "javascript",
    options: [
      "Because `Math.pow` is slower than `Math.random`",
      "To make failed requests retry immediately with 0ms always",
      "Because HTTP `429` forbids deterministic waits",
      "To desynchronize thousands of failing clients so they don't all slam a recovering dependency in lockstep waves (Retry Storm)"
    ],
    correctIndex: 3,
    explanation: "Deterministic backoff still synchronizes clients that failed together during a blip; random jitter spreads retries evenly."
  },
  {
    id: "backend-hard-mcq-033",
    number: 33,
    refQuestionId: "backend-hard-061",
    topic: "Resilience & Fault Tolerance",
    question: "Gateway -> Auth -> Billing -> DB: if each hop retries 3 times (`4` total attempts per hop) when DB slows down, how many total attempts can hit the struggling DB for ONE incoming user request?",
    options: [
      "Up to `4 * 4 * 4 = 64` requests (exponential retry amplification!)",
      "4 requests",
      "12 requests",
      "3 requests"
    ],
    correctIndex: 0,
    explanation: "Nested retries across `k` hops amplify load exponentially (`attempts^k`); retry only at one layer and enforce retry budgets + deadlines."
  },
  {
    id: "backend-hard-mcq-034",
    number: 34,
    refQuestionId: "backend-hard-062",
    topic: "Resilience & Fault Tolerance",
    question: "How does the **Bulkhead** pattern prevent a slow third-party Shipping API from taking down your `/login` and `/catalog` endpoints?",
    options: [
      "By caching `/login` responses in CDN",
      "By isolating separate connection pools / concurrency semaphores per dependency so Shipping saturation cannot starve Auth or Catalog resources",
      "By disabling timeouts on Shipping calls",
      "By merging all services into one database transaction"
    ],
    correctIndex: 1,
    explanation: "Like ship hull compartments, isolated semaphores/pools contain latency exhaustion to the failing dependency alone."
  },
  {
    id: "backend-hard-mcq-035",
    number: 35,
    refQuestionId: "backend-hard-063",
    topic: "Resilience & Fault Tolerance",
    question: "When an API server's in-flight concurrency hits its safe ceiling during a massive traffic surge, what does **Load Shedding** do?",
    options: [
      "Queues every extra request in unbounded RAM until OOM",
      "Turns off database transactions",
      "Immediately rejects excess/low-priority requests with `503 Service Unavailable` + `Retry-After` so active requests finish fast",
      "Reboots the load balancer"
    ],
    correctIndex: 2,
    explanation: "Shedding excess load early at the boundary prevents queue buildup, memory exhaustion, and total tail-latency collapse."
  },
  {
    id: "backend-hard-mcq-036",
    number: 36,
    refQuestionId: "backend-hard-064",
    topic: "Resilience & Fault Tolerance",
    question: "Which HTTP error response should an SDK client NEVER automatically retry?",
    options: [
      "`503 Service Unavailable`",
      "`504 Gateway Timeout`",
      "`429 Too Many Requests` (after `Retry-After`)",
      "`422 Unprocessable Content` (validation error)"
    ],
    correctIndex: 3,
    explanation: "`422` (and `400`, `401`, `403`, `404`) are non-transient client errors that will fail identically on retry, wasting capacity."
  },
  {
    id: "backend-hard-mcq-037",
    number: 37,
    refQuestionId: "backend-hard-065",
    topic: "Resilience & Fault Tolerance",
    question: "How do **Hedged Requests** reduce `p99` tail latency in multi-replica reads without doubling overall read traffic?",
    options: [
      "Only send a backup read to a second replica if the first read hasn't responded after the `p95` delay (~5% of requests), then cancel the slower one",
      "Send every single read to 5 replicas simultaneously at `t = 0`",
      "Cache only `p99` errors",
      "Retry `POST` mutations without idempotency keys"
    ],
    correctIndex: 0,
    explanation: "Waiting until the `p95` threshold before hedging caps extra read load to ~5% while dramatically trimming `p99` outliers."
  },
  {
    id: "backend-hard-mcq-038",
    number: 38,
    refQuestionId: "backend-hard-070",
    topic: "Resilience & Fault Tolerance",
    question: "By Little's Law (`L = λ × W`), an API processes `400 req/s` (`λ`). Normally each request holds a DB connection for `25ms` (`0.025s`). If a missing index pushes DB query latency to `500ms` (`0.5s`), how many concurrent DB connections (`L`) are needed on average to sustain `400 req/s`?",
    options: [
      "10 connections",
      "200 connections (up from 10—causing instant pool exhaustion!)",
      "40 connections",
      "800 connections"
    ],
    correctIndex: 1,
    explanation: "`400 × 0.025 = 10` connections normally; `400 × 0.5 = 200` connections during the slowdown—showing why latency spikes exhaust pools."
  },
  {
    id: "backend-hard-mcq-039",
    number: 39,
    refQuestionId: "backend-hard-072",
    topic: "GraphQL, DataLoader & gRPC",
    question: "Why MUST a GraphQL server instantiate a brand-new `DataLoader` inside the per-request `context` factory instead of sharing one global `DataLoader` singleton?",
    code: `const userLoader = new DataLoader(async (ids) => {
  const { rows } = await pool.query("SELECT * FROM users WHERE id = ANY($1)", [ids]);
  const map = new Map(rows.map((r) => [r.id, r]));
  return ids.map((id) => map.get(id) ?? null);
});`,
    language: "javascript",
    options: [
      "Global DataLoaders cannot use `Promise.all`",
      "DataLoader only caches strings",
      "DataLoader caches loaded results indefinitely in memory for its lifetime—a shared singleton leaks stale or unauthorized data across users/requests!",
      "Express throws a `SyntaxError` on global instances"
    ],
    correctIndex: 2,
    explanation: "DataLoader's memoization map has no TTL; scoping it per HTTP request isolates caching to that single request's authorization and freshness."
  },
  {
    id: "backend-hard-mcq-040",
    number: 40,
    refQuestionId: "backend-hard-081",
    topic: "GraphQL, DataLoader & gRPC",
    question: "What bug occurs if a `DataLoader` batch function simply returns `rows` directly from `SELECT * FROM users WHERE id = ANY($1)`?",
    options: [
      "PostgreSQL sorts `ANY($1)` alphabetically",
      "DataLoader converts arrays into Sets",
      "`ANY($1)` fails for more than 10 IDs",
      "SQL returns rows in arbitrary order and omits missing IDs, violating DataLoader's requirement that output matches `keys` length and index order"
    ],
    correctIndex: 3,
    explanation: "Always map SQL rows into a `Map` keyed by ID and return `keys.map(k => map.get(k) ?? null)`."
  },
  {
    id: "backend-hard-mcq-041",
    number: 41,
    refQuestionId: "backend-hard-073",
    topic: "GraphQL, DataLoader & gRPC",
    question: "Which attack vector is unique to GraphQL (compared to fixed REST endpoints) and mitigated by **Query Depth Limiting** and **Query Cost Analysis**?",
    options: [
      "Clients crafting deeply nested cyclic queries (`author { posts { author { posts ... }}}`) or alias bombs that trigger exponential DB work",
      "HTTP `OPTIONS` preflight requests",
      "Sending `Accept-Encoding: br`",
      "Missing `Location` headers on `201`"
    ],
    correctIndex: 0,
    explanation: "Arbitrary client-shaped GraphQL ASTs require depth caps, complexity scoring, or Persisted Queries to prevent resource-exhaustion DoS."
  },
  {
    id: "backend-hard-mcq-042",
    number: 42,
    refQuestionId: "backend-hard-074",
    topic: "GraphQL, DataLoader & gRPC",
    question: "Why are **Protobuf** messages over **gRPC** typically smaller and faster to serialize than REST + JSON?",
    options: [
      "Protobuf sends plain English text without keys",
      "Protobuf uses compact binary encoding keyed by numeric field tags (`1, 2`) rather than repeating string property names, running natively over multiplexed HTTP/2",
      "gRPC disables TCP flow control",
      "Protobuf caches every message in Redis"
    ],
    correctIndex: 1,
    explanation: "Binary wire encoding with numeric tags avoids repeated JSON key strings and expensive text parsing, while HTTP/2 multiplexes calls over one socket."
  },
  {
    id: "backend-hard-mcq-043",
    number: 43,
    refQuestionId: "backend-hard-076",
    topic: "GraphQL, DataLoader & gRPC",
    question: "You scale a gRPC microservice from 2 pods to 10 pods behind a basic **L4 TCP** load balancer, yet the 8 new pods receive almost 0% of existing client RPC traffic. Why?",
    options: [
      "gRPC clients cannot resolve DNS for 10 pods",
      "Protobuf forbids more than 2 connections",
      "HTTP/2 multiplexes all gRPC calls over a single persistent TCP connection, so L4 TCP balancing pins existing clients to the original 2 pods; use L7 load balancing",
      "The 8 new pods lack TLS certificates"
    ],
    correctIndex: 2,
    explanation: "L4 balances per TCP connection, not per HTTP/2 request stream—L7 proxies (Envoy/Linkerd) or client-side gRPC load balancing distribute individual RPCs."
  },
  {
    id: "backend-hard-mcq-044",
    number: 44,
    refQuestionId: "backend-hard-077",
    topic: "GraphQL, DataLoader & gRPC",
    question: "When removing an obsolete field `string legacy_code = 4;` from a `.proto` file, what must you add so future engineers don't accidentally break backwards compatibility?",
    options: [
      "Rename tag `4` immediately to a new `int64` field",
      "Reset all tags starting from `1`",
      "Delete the field and comment `// free`",
      "Add `reserved 4;` (and `reserved \"legacy_code\";`) so tag `4` is never reused"
    ],
    correctIndex: 3,
    explanation: "Reusing a previously assigned Protobuf field tag causes old/new clients to misinterpret wire bytes silently."
  },
  {
    id: "backend-hard-mcq-045",
    number: 45,
    refQuestionId: "backend-hard-083",
    topic: "Distributed Locking & Concurrency",
    question: "Why does releasing a Redis distributed lock use this Lua script instead of a plain `redis.del(lockKey)`?",
    code: `if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("del", KEYS[1])
else
  return 0
end`,
    language: "bash",
    options: [
      "If Worker A's TTL expired while paused and Worker B acquired the lock, plain `DEL` from Worker A would accidentally delete Worker B's active lock!",
      "Redis `DEL` only accepts integers",
      "Lua makes the lock never expire",
      "Plain `DEL` broadcasts to all Redis Cluster nodes"
    ],
    correctIndex: 0,
    explanation: "Checking the unique owner token atomically before deleting guarantees a slow worker never releases someone else's lock."
  },
  {
    id: "backend-hard-mcq-046",
    number: 46,
    refQuestionId: "backend-hard-084",
    topic: "Distributed Locking & Concurrency",
    question: "Worker A holds a Redis lock (with Redlock), pauses 20s during a stop-the-world GC pause, its TTL expires, and Worker B acquires the lock and writes to storage. How do **Fencing Tokens** prevent Worker A from corrupting storage when it wakes up?",
    options: [
      "Fencing tokens double the Redis TTL",
      "The lock service issues monotonically increasing token numbers (`33`, then `34`), and the storage layer rejects Worker A's write carrying older token `33`",
      "Fencing tokens kill Worker A via SSH",
      "Fencing tokens turn off garbage collection"
    ],
    correctIndex: 1,
    explanation: "Because storage enforces `writeToken >= lastSeenToken`, stale delayed writes from expired lock holders are rejected safely."
  },
  {
    id: "backend-hard-mcq-047",
    number: 47,
    refQuestionId: "backend-hard-085",
    topic: "Distributed Locking & Concurrency",
    question: "When mutual exclusion is required for strict **correctness** (preventing double-writes even under single-node crash/failover), which store is safer than standard asynchronous-replicated Redis?",
    options: [
      "Local `Map` inside Node.js",
      "Memcached",
      "Consensus-backed stores like etcd or ZooKeeper (with ephemeral leases + revision fencing tokens)",
      "Browser `sessionStorage`"
    ],
    correctIndex: 2,
    explanation: "etcd/ZooKeeper use linearizable Raft/Zab consensus and monotonic revision numbers for true correctness locks."
  },
  {
    id: "backend-hard-mcq-048",
    number: 48,
    refQuestionId: "backend-hard-090",
    topic: "Distributed Locking & Concurrency",
    question: "In a single-process Node.js server, why can this function still oversell inventory when two HTTP requests arrive concurrently?",
    code: `async function reserveItem(sku) {
  const qty = await cache.get(sku);
  if (qty > 0) {
    await cache.set(sku, qty - 1);
    return true;
  }
  return false;
}`,
    language: "javascript",
    options: [
      "`cache.get` converts numbers to booleans",
      "Node.js spawns a new thread per `async` call",
      "`if (qty > 0)` runs synchronously before `cache` initializes",
      "Each `await` yields to the event loop, so Request 2 reads `qty = 1` before Request 1's `cache.set` executes"
    ],
    correctIndex: 3,
    explanation: "Even on one thread, interleaving across `await` boundaries creates classic TOCTOU race conditions; use atomic `DECR` / Lua / SQL `WHERE qty > 0`."
  },
  {
    id: "backend-hard-mcq-049",
    number: 49,
    refQuestionId: "backend-hard-092",
    topic: "Zero-Downtime Schema Migrations",
    question: "You want to rename `users.full_name` to `users.display_name` with **zero downtime** across rolling deployments. What is the correct Expand-and-Contract sequence?",
    options: [
      "Add `display_name` (nullable) -> deploy dual-write code & backfill -> switch reads to `display_name` -> stop writing `full_name` -> drop `full_name`",
      "Run `ALTER TABLE users RENAME COLUMN full_name TO display_name` and redeploy afterward",
      "Drop `full_name` first, then add `display_name`",
      "Take the database offline for 10 minutes"
    ],
    correctIndex: 0,
    explanation: "Expand-Contract ensures both old and new application pods running concurrently during rollout see compatible columns."
  },
  {
    id: "backend-hard-mcq-050",
    number: 50,
    refQuestionId: "backend-hard-093",
    topic: "Zero-Downtime Schema Migrations",
    question: "Why should PostgreSQL migrations ALWAYS set `SET lock_timeout = '2s';` before running `ALTER TABLE` on a busy table?",
    code: `SET lock_timeout = '2s';
ALTER TABLE orders ADD COLUMN notes TEXT;`,
    language: "bash",
    options: [
      "It makes `ALTER TABLE` run 10x faster",
      "If a slow query blocks `ALTER TABLE` from getting `ACCESS EXCLUSIVE`, all new `SELECT`s/writes queue behind the waiting `ALTER`—`lock_timeout` aborts cleanly before causing a site outage",
      "PostgreSQL rejects `ALTER TABLE` without `lock_timeout`",
      "It disables `AUTOVACUUM` temporarily"
    ],
    correctIndex: 1,
    explanation: "A queued `ACCESS EXCLUSIVE` lock blocks every subsequent read and write behind it; failing fast with `lock_timeout` protects live traffic."
  },
  {
    id: "backend-hard-mcq-051",
    number: 51,
    refQuestionId: "backend-hard-094",
    topic: "Zero-Downtime Schema Migrations",
    question: "How do you add a new `FOREIGN KEY` constraint to a 100M-row PostgreSQL table without locking concurrent `INSERT`/`UPDATE` writes during full-table validation?",
    options: [
      "Run `ALTER TABLE ... ADD CONSTRAINT ...` directly in one command",
      "Drop all indexes on the table first",
      "Add the constraint with `NOT VALID` (fast metadata lock), then run `ALTER TABLE ... VALIDATE CONSTRAINT` separately (non-blocking for writes)",
      "Restart PostgreSQL in single-user mode"
    ],
    correctIndex: 2,
    explanation: "`NOT VALID` enforces the constraint immediately for new rows without scanning old ones, and `VALIDATE CONSTRAINT` checks history under a `SHARE UPDATE EXCLUSIVE` lock."
  },
  {
    id: "backend-hard-mcq-052",
    number: 52,
    refQuestionId: "backend-hard-097",
    topic: "Zero-Downtime Schema Migrations",
    question: "Why should database schema migrations NOT run inside every app container's startup command when deploying 15 Kubernetes replicas?",
    options: [
      "Kubernetes containers cannot access PostgreSQL",
      "Migrations require HTTP `PUT` requests",
      "Node.js cannot execute DDL statements",
      "15 pods racing migrations simultaneously contend on locks, fail readiness probes during long DDL, or roll out incompatible schemas"
    ],
    correctIndex: 3,
    explanation: "Run backward-compatible migrations once in a dedicated CI/pre-deploy job before rolling application pods."
  },
  {
    id: "backend-hard-mcq-053",
    number: 53,
    refQuestionId: "backend-hard-099",
    topic: "Observability, Tracing & SLOs",
    question: "In OpenTelemetry distributed tracing, what is the purpose of propagating the W3C `traceparent` HTTP header across microservices?",
    code: `// version - trace_id - parent_span_id - flags
"00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"`,
    language: "javascript",
    options: [
      "It passes the shared `trace_id` and `parent_span_id` so downstream spans link cleanly into one unified end-to-end trace waterfall",
      "It encrypts the HTTP body",
      "It authenticates OAuth users",
      "It configures Prometheus scrape intervals"
    ],
    correctIndex: 0,
    explanation: "Context propagation via `traceparent` stitches spans generated by independent services and async queues into a single request trace."
  },
  {
    id: "backend-hard-mcq-054",
    number: 54,
    refQuestionId: "backend-hard-100",
    topic: "Observability, Tracing & SLOs",
    question: "Your API runs on 10 servers. Each exports its own `p99_latency_ms` gauge. Why is computing `AVG(p99_latency_ms)` across the 10 servers mathematically wrong?",
    options: [
      "Prometheus cannot divide by 10",
      "Percentiles are non-additive—averaging per-server `p99`s misrepresents the true cluster `p99`; aggregate raw histogram buckets instead",
      "`p99` only measures database queries",
      "Averages always overestimate `p99`"
    ],
    correctIndex: 1,
    explanation: "Servers handle unequal traffic and skewed distributions; sum/merge histogram buckets across pods first, then compute `histogram_quantile(0.99, ...)`."
  },
  {
    id: "backend-hard-mcq-055",
    number: 55,
    refQuestionId: "backend-hard-101",
    topic: "Observability, Tracing & SLOs",
    question: "Which three golden dimensions define the **RED** monitoring method for request-driven services?",
    options: [
      "Retries, Encryption, Disk",
      "RAM, Errors, Deadlocks",
      "Rate (requests/sec), Errors (failed requests/sec), and Duration (latency histogram)",
      "Replicas, Evictions, Downtime"
    ],
    correctIndex: 2,
    explanation: "RED tracks Rate, Errors, and Duration for services; USE tracks Utilization, Saturation, and Errors for underlying infrastructure."
  },
  {
    id: "backend-hard-mcq-056",
    number: 56,
    refQuestionId: "backend-hard-102",
    topic: "Observability, Tracing & SLOs",
    question: "An engineer adds `user_id` and `request_id` as labels on a Prometheus HTTP duration histogram (`http_request_duration_seconds{route, user_id, request_id}`). What happens in production?",
    options: [
      "Prometheus automatically deduplicates `request_id`",
      "Histograms become 10x faster to query",
      "Grafana hides `user_id` automatically",
      "High-cardinality label explosion creates millions of unique time series, OOM-crashing Prometheus and exploding metric bills"
    ],
    correctIndex: 3,
    explanation: "Keep metric labels strictly bounded/low-cardinality (route templates, status class, method); store `user_id` and `request_id` in structured logs and traces."
  },
  {
    id: "backend-hard-mcq-057",
    number: 57,
    refQuestionId: "backend-hard-103",
    topic: "Observability, Tracing & SLOs",
    question: "A service has a `99.9%` availability SLO over a 30-day (~43,200 minute) window. Roughly how large is its monthly **Error Budget**?",
    options: [
      "~43.2 minutes of allowable downtime / budget burn",
      "~432 minutes",
      "0 minutes (zero errors allowed)",
      "~4.3 hours"
    ],
    correctIndex: 0,
    explanation: "`0.1%` (`0.001`) of `43,200` minutes = `43.2` minutes—guiding release velocity vs reliability investments."
  },
  {
    id: "backend-hard-mcq-058",
    number: 58,
    refQuestionId: "backend-hard-104",
    topic: "Observability, Tracing & SLOs",
    question: "Why is **Tail-Based Sampling** in an OpenTelemetry Collector often superior to **Head-Based Sampling** at 1%?",
    options: [
      "Tail-based sampling uses zero RAM in the collector",
      "Tail-based sampling inspects completed traces so it can retain 100% of error and slow-outlier traces while downsampling normal fast traffic",
      "Head-based sampling cannot trace HTTP `GET` requests",
      "Tail-based sampling eliminates `traceparent` headers"
    ],
    correctIndex: 1,
    explanation: "Random 1% head sampling drops 99% of production errors before knowing they failed; tail sampling waits for trace completion to keep anomalies."
  },
  {
    id: "backend-hard-mcq-059",
    number: 59,
    refQuestionId: "backend-hard-105",
    topic: "Observability, Tracing & SLOs",
    question: "Why do SRE teams page on **SLO multi-window Error Budget Burn Rate** instead of raw `CPU > 80%` alerts?",
    options: [
      "Prometheus cannot measure CPU",
      "CPU never affects latency",
      "Burn-rate alerts fire only when user-facing reliability is actually eroding fast enough to threaten the SLO, slashing noisy false alarms",
      "Burn-rate alerts disable logging automatically"
    ],
    correctIndex: 2,
    explanation: "High CPU with healthy latency/errors doesn't wake engineers needlessly; rapid error-budget burn directly reflects user pain."
  },
  {
    id: "backend-hard-mcq-060",
    number: 60,
    refQuestionId: "backend-hard-003",
    topic: "Distributed Systems & Consensus",
    question: "Which consistency guarantee ensures that once ANY client completes a write, every subsequent read by ANY client anywhere sees that write (or a newer one) in real-time order?",
    options: [
      "Eventual Consistency",
      "Read-Your-Own-Writes only",
      "Causal Consistency",
      "Linearizability (Strong Consistency)"
    ],
    correctIndex: 3,
    explanation: "Linearizability enforces a single global real-time ordering across all operations and clients."
  },
  {
    id: "backend-hard-mcq-061",
    number: 61,
    refQuestionId: "backend-hard-010",
    topic: "Distributed Systems & Consensus",
    question: "How do clusters like Cassandra or Consul propagate membership and node health updates without a central coordinator bottleneck?",
    options: [
      "Gossip (Epidemic) protocol—each node periodically exchanges state with a few random peers, converging in `O(log N)` rounds",
      "Broadcasting every heartbeat to a single PostgreSQL table",
      "Two-Phase Commit across all nodes every 100ms",
      "DNS TXT polling"
    ],
    correctIndex: 0,
    explanation: "Peer-to-peer Gossip spreads state exponentially fast with no single point of failure."
  },
  {
    id: "backend-hard-mcq-062",
    number: 62,
    refQuestionId: "backend-hard-012",
    topic: "Distributed Systems & Consensus",
    question: "How do real consensus protocols like Raft and Paxos deal with the **FLP Impossibility** theorem?",
    options: [
      "They assume packets never drop or delay",
      "They guarantee Safety always and use randomized timeouts/election delays (partial synchrony) to achieve practical Liveness",
      "They turn off leader election",
      "They rely on `READ UNCOMMITTED`"
    ],
    correctIndex: 1,
    explanation: "FLP shows deterministic termination is impossible in unbounded async networks; randomized election timers break symmetry in practice."
  },
  {
    id: "backend-hard-mcq-063",
    number: 63,
    refQuestionId: "backend-hard-014",
    topic: "Distributed Systems & Consensus",
    question: "What is the major operational downside of **Multi-Leader** database replication across regions compared to Single-Leader?",
    options: [
      "Local region writes become slower",
      "Replicas cannot serve reads",
      "Concurrent writes to the same record in two regions create write conflicts requiring deterministic conflict resolution (CRDTs/LWW/merge)",
      "It forbids horizontal scaling"
    ],
    correctIndex: 2,
    explanation: "Multi-leader lowers local geo-write latency, but two leaders accepting concurrent writes to the same key require conflict handling."
  },
  {
    id: "backend-hard-mcq-064",
    number: 64,
    refQuestionId: "backend-hard-016",
    topic: "Distributed Systems & Consensus",
    question: "Which pair of properties lets an event consumer safely handle BOTH duplicate deliveries AND out-of-order event arrivals?",
    options: [
      "Synchronous and Stateful",
      "Encrypted and Compressed",
      "Blocking and Pessimistic",
      "Idempotence (`f(f(x)) = f(x)`) and Commutativity (`g(f(x)) = f(g(x))`)"
    ],
    correctIndex: 3,
    explanation: "Idempotence neutralizes duplicates; commutativity neutralizes out-of-order execution."
  },
  {
    id: "backend-hard-mcq-065",
    number: 65,
    refQuestionId: "backend-hard-019",
    topic: "Consistent Hashing & Sharding",
    question: "Compared to Hash-Based Sharding, what is the biggest strength and biggest weakness of **Range-Based Sharding**?",
    options: [
      "Strength: fast contiguous range scans on one shard; Weakness: risk of write hotspots on the newest/active range",
      "Strength: zero hotspots; Weakness: impossible to query by key",
      "Strength: automatic cross-shard joins; Weakness: no indexes",
      "Strength: `O(1)` scatter-gather; Weakness: no sorting"
    ],
    correctIndex: 0,
    explanation: "Range sharding keeps adjacent keys together for range queries, but sequential inserts pile onto the tail shard."
  },
  {
    id: "backend-hard-mcq-066",
    number: 66,
    refQuestionId: "backend-hard-023",
    topic: "Consistent Hashing & Sharding",
    question: "Once `orders` and `order_items` are horizontally sharded across 8 PostgreSQL servers, how do you preserve fast local `JOIN`s and ACID transactions between an order and its line items?",
    options: [
      "Use cross-database 2PC on every read",
      "Co-locate both `orders` and `order_items` using the exact same shard key (e.g., `tenant_id` or `order_id`) so related rows live on one shard",
      "Store `order_items` only in browser `localStorage`",
      "Disable foreign keys and `JOIN` in Node.js across all 8 shards"
    ],
    correctIndex: 1,
    explanation: "Co-locating related entity hierarchies by the same shard key keeps joins and transactions local to a single shard."
  },
  {
    id: "backend-hard-mcq-067",
    number: 67,
    refQuestionId: "backend-hard-024",
    topic: "Consistent Hashing & Sharding",
    question: "Why do sharded databases typically create many *logical* shards (e.g., 1,024 virtual shards) mapped onto fewer *physical* hosts?",
    options: [
      "Because SQL limits tables to 1,024 rows",
      "To avoid needing primary keys",
      "So you can rebalance load online by migrating whole logical shards to new physical servers via CDC without re-hashing every row",
      "To disable replication"
    ],
    correctIndex: 2,
    explanation: "Decoupling logical shard count from physical machine count lets you split hot hosts smoothly by moving logical shard ranges."
  },
  {
    id: "backend-hard-mcq-068",
    number: 68,
    refQuestionId: "backend-hard-025",
    topic: "Consistent Hashing & Sharding",
    question: "How does **Rendezvous Hashing (Highest Random Weight)** select the target node for a given `key`?",
    code: `for (const node of nodes) {
  const score = hashFn(\`\${node}:\${key}\`);
  if (score > bestScore) { bestScore = score; bestNode = node; }
}`,
    language: "javascript",
    options: [
      "It picks a random node on every read",
      "It hashes only the node IP",
      "It always picks `nodes[0]` unless `nodes[0]` crashes",
      "It computes `hash(node, key)` for each active node and picks the node with the highest score—achieving uniform spread without virtual nodes"
    ],
    correctIndex: 3,
    explanation: "HRW/Rendezvous hashing distributes keys evenly across nodes and remaps only `~1/N` keys when membership changes, with zero ring-vnode setup."
  },
  {
    id: "backend-hard-mcq-069",
    number: 69,
    refQuestionId: "backend-hard-029",
    topic: "Consistent Hashing & Sharding",
    question: "Besides lower local latency, what major regulatory benefit does **Geo-Partitioning** (region-pinned shards) provide?",
    options: [
      "Data residency compliance (e.g., keeping EU user PII strictly on EU database shards for GDPR)",
      "Skipping password hashing",
      "Eliminating HTTPS certificates",
      "Running SQL without indexes"
    ],
    correctIndex: 0,
    explanation: "Pinning user shards by region satisfies regional data-sovereignty rules while keeping queries close to users."
  },
  {
    id: "backend-hard-mcq-070",
    number: 70,
    refQuestionId: "backend-hard-033",
    topic: "Message Queues & Streaming",
    question: "How do production payment/order backends typically achieve effective **Exactly-Once** business outcomes over an **At-Least-Once** message broker?",
    options: [
      "Set `acks=0` and never retry",
      "Combine At-Least-Once broker delivery with **Idempotent Consumers** (e.g., `UNIQUE (event_id)` deduplication inside the local DB transaction)",
      "Run Kafka with 1 partition and no consumer groups",
      "Turn off broker persistence"
    ],
    correctIndex: 1,
    explanation: "Since networks can drop ACKs, at-least-once delivery + idempotent processing gives safe end-to-end exactly-once side effects."
  },
  {
    id: "backend-hard-mcq-071",
    number: 71,
    refQuestionId: "backend-hard-037",
    topic: "Message Queues & Streaming",
    question: "When an `OrderPlaced` event must trigger THREE independent services (Email receipt, Fraud scoring, and Analytics warehouse), which messaging topology fits best?",
    options: [
      "One shared competing-consumer group across all 3 services",
      "Polling `SELECT *` from the Email service",
      "Publish/Subscribe Fan-out (e.g., SNS->3 SQS queues or 3 distinct Kafka Consumer Groups) so each service receives its own copy",
      "HTTP `HEAD` requests"
    ],
    correctIndex: 2,
    explanation: "Fan-out delivers every event independently to each subscriber group, whereas competing consumers split messages so only one worker sees each."
  },
  {
    id: "backend-hard-mcq-072",
    number: 72,
    refQuestionId: "backend-hard-039",
    topic: "Message Queues & Streaming",
    question: "Why is calling `await sleep(30_000)` inside a Kafka consumer to retry a transient failure an anti-pattern?",
    options: [
      "Node.js forbids `setTimeout` inside Kafka handlers",
      "Sleeping deletes messages from disk",
      "Kafka encrypts sleeping threads",
      "It blocks all subsequent healthy messages on that partition and risks exceeding `max.poll.interval.ms` (triggering rebalances); use non-blocking retry topics instead"
    ],
    correctIndex: 3,
    explanation: "Offloading delayed retries to dedicated retry topics (`topic.retry-1m`, `topic.dlq`) keeps the main partition moving smoothly."
  },
  {
    id: "backend-hard-mcq-073",
    number: 73,
    refQuestionId: "backend-hard-042",
    topic: "Message Queues & Streaming",
    question: "What critical safeguard does a **Schema Registry** provide in an event-driven microservice platform?",
    options: [
      "It enforces backward/forward compatibility rules on Protobuf/Avro/JSON event schemas so producers cannot silently break downstream consumers",
      "It replaces PostgreSQL foreign keys",
      "It manages Kubernetes pod autoscaling",
      "It runs unit tests inside Kafka brokers"
    ],
    correctIndex: 0,
    explanation: "Validating schema evolution rules on publish/CI prevents breaking field renames or type changes from poisoning production topics."
  },
  {
    id: "backend-hard-mcq-074",
    number: 74,
    refQuestionId: "backend-hard-043",
    topic: "Message Queues & Streaming",
    question: "Your Kafka **Consumer Lag** climbs from `100` to `2,000,000` messages. Which action addresses a downstream per-message DB insert bottleneck effectively?",
    options: [
      "Set `acks=0` on producers",
      "Batch consumed messages into bulk DB inserts/upserts (e.g., 200 events per transaction) and scale partitions + workers",
      "Delete the consumer group",
      "Switch to `KEYS *` in Redis"
    ],
    correctIndex: 1,
    explanation: "Batching DB writes slashes per-event round-trip/commit overhead, and adding partitions + workers scales horizontal throughput."
  },
  {
    id: "backend-hard-mcq-075",
    number: 75,
    refQuestionId: "backend-hard-046",
    topic: "Message Queues & Streaming",
    question: "Tenant A uploads a 1-million-row CSV import into a shared background job queue, delaying Tenant B's 1-second welcome emails by 2 hours. How do you stop this noisy-neighbor starvation?",
    options: [
      "Increase `VisibilityTimeout` to 3 hours",
      "Merge all queues into one single thread",
      "Separate interactive vs bulk queues, enforce per-tenant concurrency caps, or schedule fairly across per-tenant sub-queues",
      "Drop Tenant B's jobs after 1 minute"
    ],
    correctIndex: 2,
    explanation: "Workload isolation (bulk vs real-time queues) and per-tenant fair queuing keep one heavy tenant from starving others."
  },
  {
    id: "backend-hard-mcq-076",
    number: 76,
    refQuestionId: "backend-hard-053",
    topic: "Distributed Transactions & Sagas",
    question: "In a Saga rollback, what happens if a **compensating transaction** (like `refundPayment`) fails with a temporary `503`?",
    options: [
      "Give up immediately and leave the Saga half-undone",
      "Roll back the user's HTTP response from 20 minutes ago",
      "Delete the database table",
      "Retry idempotently with exponential backoff until it succeeds (escalating to DLQ/ops alert on permanent failure), because backward recovery cannot safely stop halfway"
    ],
    correctIndex: 3,
    explanation: "Compensating steps must be idempotent and retried reliably so the Saga reaches a consistent terminal state."
  },
  {
    id: "backend-hard-mcq-077",
    number: 77,
    refQuestionId: "backend-hard-054",
    topic: "Distributed Transactions & Sagas",
    question: "In Saga design, what defines the **Pivot Transaction**?",
    options: [
      "The point-of-no-return step (e.g., irreversible card settlement/booking) separating earlier Compensatable steps from later Retryable steps",
      "The final `console.log` statement",
      "The database `BEGIN` keyword",
      "A step that runs only in development"
    ],
    correctIndex: 0,
    explanation: "Structuring Sagas as `Compensatable -> Pivot -> Retryable` simplifies reasoning because steps after the pivot only ever move forward via retries."
  },
  {
    id: "backend-hard-mcq-078",
    number: 78,
    refQuestionId: "backend-hard-055",
    topic: "Distributed Transactions & Sagas",
    question: "Why do teams adopt durable execution platforms like **Temporal** for complex multi-day Sagas instead of hand-rolled cron + SQS state tables?",
    options: [
      "Temporal replaces PostgreSQL completely",
      "Temporal persists workflow execution history automatically, providing durable timers, retries, and crash recovery directly in linear code",
      "Temporal runs inside the browser",
      "Temporal disables retries"
    ],
    correctIndex: 1,
    explanation: "Durable workflow engines eliminate fragile manual state-machine tables and cron polling for long-lived distributed orchestration."
  },
  {
    id: "backend-hard-mcq-079",
    number: 79,
    refQuestionId: "backend-hard-056",
    topic: "Distributed Transactions & Sagas",
    question: "How does **CQRS** (Command Query Responsibility Segregation) solve complex search/dashboard bottlenecks without overloading transactional OLTP tables?",
    options: [
      "It forbids `SELECT` queries altogether",
      "It runs `SELECT *` on the write primary without indexes",
      "It separates normalized ACID write models from specialized denormalized read projections (e.g., Elasticsearch/Redis/views) updated asynchronously via Outbox/CDC",
      "It stores all data in CSV files"
    ],
    correctIndex: 2,
    explanation: "CQRS lets write models enforce strict invariants while read models optimize arbitrary denormalized query patterns independently."
  },
  {
    id: "backend-hard-mcq-080",
    number: 80,
    refQuestionId: "backend-hard-057",
    topic: "Distributed Transactions & Sagas",
    question: "In an **Event-Sourced** system with immutable append-only event logs, how do teams typically comply with GDPR 'right to erasure' requests for a deleted user?",
    options: [
      "Rewrite every archived snapshot manually",
      "Ignore GDPR because events are immutable",
      "Delete the entire Kafka cluster",
      "Encrypt user PII inside events with a per-user key stored separately, then delete that encryption key ('crypto-shredding')"
    ],
    correctIndex: 3,
    explanation: "Crypto-shredding destroys the per-user key so historical immutable events containing encrypted PII become permanently unreadable."
  },
  {
    id: "backend-hard-mcq-081",
    number: 81,
    refQuestionId: "backend-hard-066",
    topic: "Resilience & Fault Tolerance",
    question: "What defines a **Metastable Failure** in a backend system?",
    options: [
      "A degraded overload state (caused by retry storms, filled queues, or cold caches) that persists indefinitely even after the initial traffic spike subsides",
      "A scheduled maintenance window",
      "A single `404` error",
      "A successful blue-green deployment"
    ],
    correctIndex: 0,
    explanation: "Because clearing bloated retry/timeout work consumes capacity needed for normal traffic, the system stays trapped in failure until load is shed or queues drained."
  },
  {
    id: "backend-hard-mcq-082",
    number: 82,
    refQuestionId: "backend-hard-067",
    topic: "Resilience & Fault Tolerance",
    question: "How does **Adaptive Concurrency Limiting** protect a service better than a hardcoded static concurrency cap?",
    options: [
      "It sets concurrency to infinity",
      "It continuously tracks min RTT vs current queuing RTT (via Little's Law) and dynamically lowers allowed concurrency when downstream slows down",
      "It disables health checks",
      "It doubles retries during outages"
    ],
    correctIndex: 1,
    explanation: "Dynamic concurrency limits automatically tighten when latency spikes, preventing queue buildup regardless of instance count or downstream capacity shifts."
  },
  {
    id: "backend-hard-mcq-083",
    number: 83,
    refQuestionId: "backend-hard-068",
    topic: "Resilience & Fault Tolerance",
    question: "What problem does passing `signal: AbortSignal.timeout(4000)` to outbound `fetch()` calls prevent?",
    code: `const res = await fetch("https://payments.internal/charge", {
  method: "POST",
  signal: AbortSignal.timeout(4000),
  body: JSON.stringify(payload)
});`,
    language: "javascript",
    options: [
      "JSON syntax errors",
      "DNS caching",
      "Hung sockets/black-holed upstreams pinning request handlers and memory indefinitely until Node runs out of descriptors",
      "CORS preflight failures"
    ],
    correctIndex: 2,
    explanation: "Always enforce explicit deadlines on every outbound network call so hung dependencies fail fast."
  },
  {
    id: "backend-hard-mcq-084",
    number: 84,
    refQuestionId: "backend-hard-069",
    topic: "Resilience & Fault Tolerance",
    question: "The `Recommendations` microservice is down and its circuit breaker is `OPEN`. What is the best **Graceful Degradation** behavior for the Product Page API?",
    options: [
      "Return `500 Internal Server Error` for the entire product page",
      "Wait 60 seconds per request hoping it recovers",
      "Restart the database",
      "Serve cached/default fallback recommendations (or omit the widget) so core product details and Add-to-Cart keep working"
    ],
    correctIndex: 3,
    explanation: "Non-critical dependencies should degrade gracefully to fallback/stale data rather than breaking core revenue paths."
  },
  {
    id: "backend-hard-mcq-085",
    number: 85,
    refQuestionId: "backend-hard-071",
    topic: "GraphQL, DataLoader & gRPC",
    question: "Why does `query { posts(limit: 25) { title author { name } } }` trigger 26 SQL queries by default in a naive GraphQL server?",
    options: [
      "`Query.posts` runs 1 query returning 25 rows, then GraphQL invokes the `Post.author` field resolver independently 25 times",
      "GraphQL sends 26 separate HTTP requests from the browser",
      "SQL `LIMIT 25` always runs 25 queries",
      "JSON.stringify executes queries recursively"
    ],
    correctIndex: 0,
    explanation: "Per-field resolver execution runs once per element unless batched across the event-loop tick using DataLoader."
  },
  {
    id: "backend-hard-mcq-086",
    number: 86,
    refQuestionId: "backend-hard-075",
    topic: "GraphQL, DataLoader & gRPC",
    question: "For low-latency internal service-to-service streaming with strict polyglot code-generated contracts, which API technology fits best?",
    options: [
      "SOAP XML over HTTP/1.0",
      "gRPC with Protocol Buffers over HTTP/2",
      "Unauthenticated GraphQL",
      "CSV over FTP"
    ],
    correctIndex: 1,
    explanation: "gRPC + Protobuf delivers compact binary framing, bidirectional HTTP/2 streaming, and strongly typed client/server stubs across languages."
  },
  {
    id: "backend-hard-mcq-087",
    number: 87,
    refQuestionId: "backend-hard-078",
    topic: "GraphQL, DataLoader & gRPC",
    question: "Why can standard CDNs and APM status-code alerts struggle with default GraphQL APIs?",
    options: [
      "GraphQL uses UDP instead of HTTP",
      "GraphQL forbids JSON responses",
      "GraphQL typically sends every operation as `POST /graphql` and returns `200 OK` even when resolvers emit partial errors in the JSON `errors` array",
      "GraphQL responses have no headers"
    ],
    correctIndex: 2,
    explanation: "CDNs don't cache `POST` by default (use GET Persisted Queries to cache), and monitoring must inspect the JSON `errors` field alongside HTTP status."
  },
  {
    id: "backend-hard-mcq-088",
    number: 88,
    refQuestionId: "backend-hard-079",
    topic: "GraphQL, DataLoader & gRPC",
    question: "How do **gRPC Deadlines** prevent wasted work in a deep microservice call chain?",
    options: [
      "They automatically double CPU clock speed",
      "They disable retries on all nodes",
      "They cache old responses past expiry",
      "The remaining time budget propagates across hops so downstream services immediately cancel work once the caller's overall deadline expires"
    ],
    correctIndex: 3,
    explanation: "Propagated deadlines ensure downstream services don't keep burning DB/CPU for a caller that already timed out."
  },
  {
    id: "backend-hard-mcq-089",
    number: 89,
    refQuestionId: "backend-hard-082",
    topic: "GraphQL, DataLoader & gRPC",
    question: "What architectural problem does **GraphQL Federation** (Subgraphs + Router) solve?",
    options: [
      "Allows independent domain teams to deploy separate GraphQL subgraphs while presenting clients a single unified graph through a federated router",
      "Replaces all databases with SQLite",
      "Eliminates DataLoader completely",
      "Converts GraphQL into REST"
    ],
    correctIndex: 0,
    explanation: "Federation avoids monolithic GraphQL bottlenecks while keeping a unified client API via `@key` entity composition across subgraphs."
  },
  {
    id: "backend-hard-mcq-090",
    number: 90,
    refQuestionId: "backend-hard-087",
    topic: "Distributed Locking & Concurrency",
    question: "For a locked job whose duration varies unpredictably from 5s to 3m, how does a **Lease Watchdog** avoid both premature lock expiry and slow crash recovery?",
    options: [
      "Set a static 24-hour TTL",
      "Use a short TTL (e.g., 20s) renewed periodically by a background heartbeat only while the worker is alive and still executing",
      "Remove TTL completely (`SET NX` with no expiry)",
      "Restart Redis every 30 seconds"
    ],
    correctIndex: 1,
    explanation: "Short auto-renewed leases let crashed workers' locks expire in ~20s while healthy long jobs keep ownership safely."
  },
  {
    id: "backend-hard-mcq-091",
    number: 91,
    refQuestionId: "backend-hard-088",
    topic: "Distributed Locking & Concurrency",
    question: "How can **Compare-And-Swap (CAS) / Conditional Writes** often eliminate external distributed locks entirely?",
    options: [
      "By turning off concurrent requests in Nginx",
      "By using `Math.random()` tokens",
      "By enforcing atomic `WHERE version = $expected AND qty >= 1` (or DynamoDB `ConditionExpression`) directly in the source datastore",
      "By storing data in `localStorage`"
    ],
    correctIndex: 2,
    explanation: "Pushing concurrency checks into atomic datastore conditional writes avoids distributed lock lease/GC-pause edge cases."
  },
  {
    id: "backend-hard-mcq-092",
    number: 92,
    refQuestionId: "backend-hard-091",
    topic: "Distributed Locking & Concurrency",
    question: "What does this `getJwksCached` Singleflight pattern accomplish when 200 requests hit an expired cache at the exact same millisecond?",
    code: `let inflightJwks = null;
async function getJwksCached() {
  if (!inflightJwks) {
    inflightJwks = fetchJwks().finally(() => { inflightJwks = null; });
  }
  return inflightJwks;
}`,
    language: "javascript",
    options: [
      "It fires 200 parallel `fetchJwks()` calls",
      "It throws an error to the other 199 callers",
      "It caches the result forever even after `finally`",
      "All 200 callers await the single shared in-flight Promise, triggering only ONE upstream `fetchJwks()` call"
    ],
    correctIndex: 3,
    explanation: "Sharing the in-flight Promise coalesces concurrent misses into one upstream fetch (Singleflight) and clears on completion."
  },
  {
    id: "backend-hard-mcq-093",
    number: 93,
    refQuestionId: "backend-hard-095",
    topic: "Zero-Downtime Schema Migrations",
    question: "In PostgreSQL 14, which DDL statement executes instantaneously as a metadata-only update vs rewriting the entire huge table under an `ACCESS EXCLUSIVE` lock?",
    options: [
      "`ADD COLUMN tier TEXT DEFAULT 'free'` is instant metadata-only; `ALTER COLUMN id TYPE BIGINT` rewrites the whole table",
      "Both rewrite the entire table",
      "Neither locks the table",
      "`ALTER COLUMN id TYPE BIGINT` is metadata-only while `ADD COLUMN` rewrites all rows"
    ],
    correctIndex: 0,
    explanation: "PG 11+ handles non-volatile column `DEFAULT` additions instantly in catalog metadata, whereas changing column types rewrites every heap page."
  },
  {
    id: "backend-hard-mcq-094",
    number: 94,
    refQuestionId: "backend-hard-096",
    topic: "Zero-Downtime Schema Migrations",
    question: "You need to backfill a new column across 80 million rows in production. Why should you avoid running one single `UPDATE users SET new_col = ...` statement?",
    options: [
      "SQL forbids `UPDATE` without `LIMIT`",
      "A single huge `UPDATE` holds locks, spikes WAL IOPS, triggers severe read-replica lag, and creates massive dead-tuple bloat; backfill in throttled PK-range batches instead",
      "`UPDATE` skips `WHERE` clauses above 1M rows",
      "PostgreSQL drops indexes on large updates"
    ],
    correctIndex: 1,
    explanation: "Batching by primary-key chunks with short pauses and replica-lag checks keeps OLTP latency and WAL volume healthy."
  },
  {
    id: "backend-hard-mcq-095",
    number: 95,
    refQuestionId: "backend-hard-098",
    topic: "Observability, Tracing & SLOs",
    question: "How do the Three Pillars of Observability (Metrics, Traces, Logs) complement each other during a production incident?",
    options: [
      "Logs replace metrics and traces completely",
      "Traces store only CPU temperature",
      "Metrics alert *that* latency/errors spiked, Traces pinpoint *which* downstream service/span slowed down, and correlated Logs show *why* (exact error context)",
      "Metrics track individual user passwords"
    ],
    correctIndex: 2,
    explanation: "Metrics give cheap aggregated symptom detection, traces map cross-service latency/errors, and trace-correlated logs explain root causes."
  },
  {
    id: "backend-hard-mcq-096",
    number: 96,
    refQuestionId: "backend-hard-015",
    topic: "Distributed Systems & Consensus",
    question: "What kind of fault-injection verification is **Jepsen** famous for?",
    options: [
      "Linting CSS stylesheets",
      "Benchmarking JSON.stringify speed",
      "Generating OpenAPI Swagger docs",
      "Testing distributed databases under network partitions, clock skew, and process pauses to verify claimed linearizability/serializability guarantees"
    ],
    correctIndex: 3,
    explanation: "Jepsen injects real network splits, packet drops, and clock jumps while checking recorded operation histories against formal consistency models."
  },
  {
    id: "backend-hard-mcq-097",
    number: 97,
    refQuestionId: "backend-hard-028",
    topic: "Consistent Hashing & Sharding",
    question: "Before taking on horizontal row sharding across multiple DB clusters, what simpler partitioning step extracts domain isolation cleanly?",
    options: [
      "Vertical / Functional partitioning—splitting distinct domain tables/services (`auth`, `billing`, `analytics`) onto separate dedicated databases",
      "Removing all foreign keys on one table",
      "Storing all rows in a single Redis string",
      "Disabling WAL logging"
    ],
    correctIndex: 0,
    explanation: "Functional/vertical splitting by service domain scales far longer with much lower operational complexity than cross-node row sharding."
  },
  {
    id: "backend-hard-mcq-098",
    number: 98,
    refQuestionId: "backend-hard-041",
    topic: "Message Queues & Streaming",
    question: "What is the key resilience advantage of **Event Carried State Transfer** (fat events) over thin **Event Notifications**?",
    options: [
      "Thin events carry zero bytes",
      "Consumers maintain local state projections from the event payload and keep working even if the upstream producer's API is temporarily down",
      "Fat events require synchronous 2PC",
      "Thin events guarantee strict cross-topic ordering"
    ],
    correctIndex: 1,
    explanation: "Embedding relevant entity state in events eliminates synchronous callback coupling back to the source service."
  },
  {
    id: "backend-hard-mcq-099",
    number: 99,
    refQuestionId: "backend-hard-080",
    topic: "GraphQL, DataLoader & gRPC",
    question: "Which gRPC streaming mode allows client and server to push independent frames simultaneously over a single HTTP/2 connection (e.g., live audio transcription)?",
    options: [
      "Unary RPC",
      "Server-only streaming",
      "Bidirectional streaming",
      "HTTP/1.1 long polling"
    ],
    correctIndex: 2,
    explanation: "Bidirectional streaming opens full-duplex independent read and write streams over a single gRPC HTTP/2 call."
  },
  {
    id: "backend-hard-mcq-100",
    number: 100,
    refQuestionId: "backend-hard-089",
    topic: "Distributed Locking & Concurrency",
    question: "A singleton billing cron scheduler runs on 3 active-standby pods for high availability. How should they decide which single pod runs the cron job at any moment?",
    options: [
      "All 3 run the cron job and hope DB locks fail",
      "Hardcode `HOSTNAME === 'pod-0'` in environment variables",
      "Let clients vote via HTTP cookies",
      "Use lease-based **Leader Election** (etcd/ZooKeeper/DB lease) so only the lease holder runs tasks and a standby promotes automatically if it crashes"
    ],
    correctIndex: 3,
    explanation: "Lease-based leader election guarantees at most one active coordinator with automatic sub-minute failover on crash."
  }
];
