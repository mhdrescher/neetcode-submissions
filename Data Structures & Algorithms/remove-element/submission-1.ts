class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {
        let numK = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === val) {
                numK++;

            }

            else if (numK > 0 && nums[i] !== val) {
                nums[i - numK] = nums[i];
            }
        }
        return nums.length - numK;
    }
}
