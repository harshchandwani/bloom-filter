Bloom Filter (JavaScript Example)
📌 What is a Bloom Filter?

A Bloom filter is a probabilistic data structure used to test whether an element is a member of a set.

Fast & memory efficient

False positives possible → It may say an element exists when it doesn’t

False negatives impossible → If it says an element does not exist, then it’s 100% correct

👉 Used in:

Databases (Cassandra, HBase, Bigtable)

Caching (Redis, CDN lookups)

Spam detection

Large-scale systems for fast membership checks

⚙️ How it works

Start with a bit array (all zeros initially).

Use multiple hash functions (k different ones).

Adding an item:

Hash it with all k functions

Mark those positions in the bit array as 1

Checking an item:

Hash it again

If all positions are 1 → might exist

If any position is 0 → definitely not presen

🔎 Key Takeaways

Bloom filters are space-efficient for large datasets.

They trade accuracy for memory → false positives can occur.

Never used when false negatives are unacceptable (e.g., security-critical checks).

Perfect for caching and large-scale lookups.
