const crypto = require("crypto");

class BloomFilter {
    constructor(size = 100, hashCount = 3) {
        this.size = size;
        this.hashCount = hashCount;
        this.bitArray = new Array(size).fill(0);
    }

    // Generate k hash values for the item
    _hashes(item) {
        let results = [];
        for (let i = 0; i < this.hashCount; i++) {
            const hash = crypto
                .createHash("md5")
                .update(item + i) // add salt (i) to make different hashes
                .digest("hex");

            // Convert hex to integer and mod with size
            const position = parseInt(hash, 16) % this.size;
            results.push(position);
        }
        return results;
    }

    // Add item to the bloom filter
    add(item) {
        this._hashes(item).forEach((pos) => {
            this.bitArray[pos] = 1;
        });
    }

    // Check if item might exist
    check(item) {
        return this._hashes(item).every((pos) => this.bitArray[pos] === 1);
    }
}

// ---------------------
// DEMO
// ---------------------
const bloom = new BloomFilter(20, 3);

bloom.add("apple");
bloom.add("banana");

console.log("apple:", bloom.check("apple"));   // true (probably exists)
console.log("banana:", bloom.check("banana")); // true (probably exists)
console.log("mango:", bloom.check("mango"));   // false (definitely not)
