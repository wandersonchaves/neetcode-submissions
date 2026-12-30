class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagramGroups: { [key: string]: string[] } = {}

        for (const str of strs) {
            const sortedStr = str.split('').sort().join('')
            if (!anagramGroups[sortedStr]) {
                anagramGroups[sortedStr] = []
            }
            anagramGroups[sortedStr].push(str)
        }

        return Object.values(anagramGroups)
    }
}
