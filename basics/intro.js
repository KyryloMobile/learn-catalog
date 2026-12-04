const catalogName = "laba1";

function durationLabel(minutes) {
  if (minutes <= 15) {
    return "less";
  }
  return "more";
}

console.log(catalogName);
console.log(durationLabel(15));
console.log(durationLabel(16));
