class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr: number[]): number[] {
        let i = 0;
        while (i < arr.length) {
            const subArray = arr.slice(i + 1).sort((a, b) => b - a);

            arr[i++] = subArray[0] ?? -1;
        }
        return arr;
    }
}
