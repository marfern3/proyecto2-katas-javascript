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
  for (const word of list) {
    if (!counts[words])
        counts[word] = 1;
    else
        counts[word]++;
  }
  return counts;
}