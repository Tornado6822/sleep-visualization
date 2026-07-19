function Test({ data }) {
  const uniquePoints = new Set(
    data.map((d) => `${d.sleepQuality},${d.stress}`),
  );

  console.log("Unique coordinates:", uniquePoints.size);
  console.log("Total records:", data.length);
}

export default Test;
