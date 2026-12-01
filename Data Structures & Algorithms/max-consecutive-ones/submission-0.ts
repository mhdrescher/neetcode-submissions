class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let maxCount = 0;
        let currStreak = 0;
        if (nums.length === 0) return maxCount;
        for (let i = 0; i < nums.length; i++) {
            const curr = nums[i];
            const prev = i > 0 ? nums[i - 1] : 0;
            if (curr) {
                currStreak++;
                if (currStreak > maxCount) maxCount++;
            } else {
                currStreak = 0;
            }
        }
        return maxCount;
    }
}
