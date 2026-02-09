let outputPattern = '';

for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= i; j++) {
    outputPattern += '*';
  }
  outputPattern += '\n';
}

console.log(outputPattern);

{
  let output = '';

  for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
      output += '*';
    }
    output += '\n';
  }

  console.log(output);
}
