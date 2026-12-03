const readings = [
    { name: "Monstera", moisture: 22 },
    { name: "Snake Plant", moisture: 15 },
    { name: "Pothos", moisture: 64 },
    { name: "Cactus", moisture: 8 },
    { name: "Fern", moisture: 30 },     
    { name: "Peace Lily", moisture: 41 },
];

function needsWater(list) {
    return list.filter((p) => p.moisture < 30); // The original used ">" which picked the plants with MORE than 30% moisture,
// meaning the ones that were already wet. Dry soil means moisture BELOW 30,
// so I changed the check to "<" so the function returns only the plants
// that actually need watering.
}

console.log("Water these:", needsWater(readings).map((p) => p.name));