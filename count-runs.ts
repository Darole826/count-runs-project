export function countRuns(bits: string): { bit: string; count: number }[] {
    if (bits.length === 0) return [];

    const result: { bit: string; count: number }[] = [];
    let currentBit = bits[0];
    let currentCount = 1;

    for (let i = 1; i < bits.length; i++) {
        if (bits[i] === currentBit) {
            // If it's the same bit, add to the count
            currentCount++;
        } else {

            result.push({ bit: currentBit, count: currentCount });
            currentBit = bits[i];
            currentCount = 1;
        }
    }

    result.push({ bit: currentBit, count: currentCount });

    return result;
}