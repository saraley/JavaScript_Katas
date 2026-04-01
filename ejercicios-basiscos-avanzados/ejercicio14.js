const words = [
    'code',
    'repeat',
    'eat',
    'sleep',
    'code',
    'enjoy',
    'sleep',
    'code',
    'enjoy',
    'sleep',
    'code'
];

function repeatCounter(list) {
    const counts = {};
    for (let i = 0; i < list.length; i++) {
        const word = list[i];
        counts[word] = (counts[word] || 0) + 1;
    }
    return counts;
}

console.log(repeatCounter(words));
// Expected output:
// { code: 4, repeat: 1, eat: 1, sleep: 3, enjoy: 2 }