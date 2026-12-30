class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const frequencyMap = new Map<number, number>()

        for (const num of nums) {
            frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1)
        }

        const frequencyArray = Array.from(frequencyMap.entries())

        frequencyArray.sort((a, b) => b[1] - a[1])

        console.log(frequencyArray)

        return frequencyArray.slice(0, k).map(pair => pair[0])
    }
}
