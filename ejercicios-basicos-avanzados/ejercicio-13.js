const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList) {
    const index = nameList.indexOf(nameToFind);
    if (index !== -1)
        return { found: true, index };
    return { found: false };
}

console.log(nameFinder(names, "Bruce"));
console.log(nameFinder(names, "Marco"));
