# Decisions

Why this project is built the way it is, in the owner's own words. Each
`<!-- OWNER: ... -->` block is for you to replace with your answer.


## Money type

Chosen: `amount` is `Float` / `DOUBLE PRECISION`.

<!-- OWNER: which type you store and return amounts as, and why; what the
README output would look like with the other option -->


## Primary keys and seed data

Chosen: `SERIAL` ids.

<!-- OWNER: what happens on the first insert after the seed, and how you
handled it -->


## Balance and available

Chosen: Current rule: balance = completed incoming − completed outgoing; available = balance − outgoing HELD; FAILED is ignored.
Still open is parent_id: whether a HELD parent stays HELD after a child transaction settles it. If it does, the hold is counted twice. Find a parent/child pair in the seed data and work through it by hand.


<!-- OWNER: which transactions count towards balance and towards available
(statuses, holds, parent_id), with an example from the data -->


## Monthly stats

Chosen: 
Months are cut in UTC. Decide whether that's right, or whether months should follow Tashkent time (UTC+5).
Only COMPLETED transactions count. A transfer between two of the user's own accounts is income on one account and expense on the other. That's correct per account, but it would double up in any user-level total.
Refunds and chargebacks (children of a parent transaction) currently count as ordinary income.
Stats are per account, so each is in a single currency. Any total across accounts would need to be grouped by currency.

<!-- OWNER: how months are cut (time zone), what counts as income and
expense (own-account transfers, refunds, chargebacks), and what you do about
accounts in different currencies -->


## Mutations and concurrency

Chosen: Each mutation runs in one database transaction: SELECT ... FOR UPDATE on the account rows, locked in id order to avoid deadlocks, at ReadCommitted. The lock is in Postgres, so it works across both replicas.
This holds only if every code path that writes to transactions takes the lock. Check whether the earlier createTransaction / updateTransactionStatus mutations are still in the code.
Evidence you can cite: the test with 10 parallel withdrawals, if you ran it, and what it returned.

<!-- OWNER: what stops two concurrent withdrawals or transfers from
overdrawing an account when the app runs in two replicas -->


## Nested data in GraphQL

Chosen: Describe the version you actually kept. If it's the one large include in user, the README query loads all of the user's transactions (outgoing and incoming) even when transactions isn't requested, because balances and stats are computed in Node.
You can see the real queries by enabling log: ['query'] on the Prisma client and running the README query.

<!-- OWNER: how user -> accounts -> transactions / monthlyStats are loaded,
and what queries hit the database for the README query (without
transactions) -->


## Database initialization

Chosen: The one-shot migrate service runs prisma migrate deploy. The app replicas start only after it exits successfully (service_completed_successfully).
migrate deploy also takes a Postgres advisory lock, so even if both replicas ran it at startup, one would wait for the other rather than corrupt anything. Check this in Prisma's docs before stating it.

<!-- OWNER: how and where migrations run, what happens when two replicas
start at the same time, and how you would make them run exactly once -->


## Dockerfile

Chosen: The final image holds production node_modules, dist and package.json, and runs as the node user. The Prisma CLI and dev dependencies are only in the migrator image.
Size: docker images test-task-app. Start time: compare the container start time with the "Nest application successfully started" log line in docker compose logs app

<!-- OWNER: what ends up in the final image and why; its size and start
time -->


## Template conventions

Chosen: I didnt used skilts

<!-- OWNER: which conventions from .claude/skills you kept, changed or
removed, and why -->


## What I delegated

Chosen: i dont get it

<!-- OWNER: what you wrote or decided yourself, what you delegated to a
tool, and how you checked the result -->
# want to mention that project structure is not optimal
- the use of graphql has no affect untill it intercepts db queries and passes selected fields to query. for example for balance it asks transactions to be shown so it db loads whole transactions to memory and the fileds are cut off via graphql so anyway db and server loads unnecasery fieds.
- indexes should be revised because name seach should be indexed as accounts in transactions.
- accounts should hold its balance not calculate each time via transactions. 
- it should be added seprate methods for each resource with pagination
## not everything i have wrote here and can be metioned during discussion