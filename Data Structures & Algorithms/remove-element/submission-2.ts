class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {
        let n = nums.length, i=0;
        while (i < n) {
            if (nums[i] == val) {
                nums[i] = nums[--n]; // Preincrement to get n-1 the first time for free
                // Don't increment, to assure that the value to be removed is not swapped in.
            } else {
                i++;
            }
        }
return n;
    }
}
