class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    minimumDeletions(s) {
         let aRight = 0;
    for (const c of s) if (c === 'a') aRight++;

    let bLeft = 0;
    let best = aRight;           // điểm cắt k = 0: xóa hết 'a'

    for (const c of s) {
        if (c === 'a') aRight--; // 'a' này chuyển sang nửa trái, không còn phải xóa
        else bLeft++;            // 'b' này nằm ở nửa trái, phải xóa
        best = Math.min(best, bLeft + aRight);
    }

    return best;
    }
}
