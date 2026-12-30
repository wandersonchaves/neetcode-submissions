class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        s = s.toLowerCase()
        t = t.toLowerCase()

        if (s.length !== t.length) {
            return false
        }

        const freqMap: { [key: string]: number } = {}
        for (const char of s) {
            if (freqMap[char]) {
                freqMap[char]++
            } else {
                freqMap[char] = 1
            }
        }

        for (const char of t) {
            if (!freqMap[char] || freqMap[char] === 0) {
                return false
            }
            freqMap[char]--
        }

        for (const key in freqMap) {
            if (freqMap[key] !== 0) {
                return false
            }
        }

        return true
    }
}
