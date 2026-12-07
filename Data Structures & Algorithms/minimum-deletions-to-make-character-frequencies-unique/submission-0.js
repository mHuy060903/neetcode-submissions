class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    minDeletions(s) {
        const freq = new Array(26).fill(0);
        for (const c of s) {
            freq[c.charCodeAt(0) - 97]++;
        }

        const used = new Set();
        let deletions = 0;

        for (let f of freq) {
            if (f === 0) continue;

            while (f > 0 && used.has(f)) {
                f--;
                deletions++;
            }
            if (f > 0) used.add(f);
        }

        return deletions;


    }
}
