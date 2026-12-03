const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Cactus", moisture: 8 },
  { name: "Fern", moisture: 30 },        // edge case: exactly 30
  { name: "Peace Lily", moisture: 41 },
];

// Fixed: dry soil means moisture BELOW 30, so the check is "<" (not ">").
// Edge case: the Fern is at exactly 30. The rule says "below 30", and 30 is
// not below 30, so the Fern should NOT need water yet. That's why I use "<"
// and not "<=". If I wanted to water at 30 too, I'd have to change it to "<=".
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));