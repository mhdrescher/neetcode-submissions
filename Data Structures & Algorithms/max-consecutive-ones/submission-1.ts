class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let maxCount = 0;
        let currStreak = 0;
        for (const curr of nums) {
            currStreak = curr === 1 ? currStreak + 1 : 0;
            maxCount = Math.max(maxCount, currStreak);
        }
        return maxCount;
    }
}
