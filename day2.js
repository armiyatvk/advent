function isSafe(reportLine) {
    const levels = reportLine.trim().split(/\s+/).map(Number);
    
    const diffs = [];
    for (let i = 0; i < levels.length - 1; i++) {
        diffs.push(levels[i + 1] - levels[i]);
    }
    
    const isIncreasing = diffs.every(diff => diff >= 1 && diff <= 3);
    
    const isDecreasing = diffs.every(diff => diff >= -3 && diff <= -1);
    
    return isIncreasing || isDecreasing;
}

function solve(inputData) {
    const lines = inputData.trim().split('\n');
    let safeCount = 0;
    
    for (const line of lines) {
        if (isSafe(line)) {
            safeCount++;
        }
    }
        
    return safeCount;
}

// dummy data
const dummyData = `
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9
`;

console.log(`Number of Safe Reports: ${solve(dummyData)}`);