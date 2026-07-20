/*
// Rows for one geography, sorted by date: for the line chart
export function seriesFor(rows, geo) {
  return rows
    .filter((r) => r.GEO === geo && r.VALUE != null)
    .map((r) => ({ date: r.REF_DATE, value: r.VALUE }))
    .sort((a, b) => (a.date > b.date ? 1 : -1))
}

const PROVINCES = [
  'Ontario', 'Quebec', 'British Columbia', 'Alberta',
  'Manitoba', 'Saskatchewan', 'Nova Scotia', 'New Brunswick',
  'Newfoundland and Labrador', 'Prince Edward Island',
]

// Latest value per province: for the bar and pie charts
export function latestByProvince(rows) {
  const latestDate = rows
    .filter((r) => r.GEO === 'Canada')
    .map((r) => r.REF_DATE)
    .sort()
    .at(-1)

  return PROVINCES.map((geo) => {
    const row = rows.find((r) => r.GEO === geo && r.REF_DATE === latestDate)
    return { geo, value: row ? row.VALUE : 0 }
  }).sort((a, b) => b.value - a.value)
}
*/

export function transformData(rows, selectedProfessions) {
  const groupedData = rows
    .filter((person) => {
      if (selectedProfessions.length === 0) {
        return true;
      }

      return selectedProfessions.includes(person.Occupation);
    })
    .reduce((accumulator, person) => {
      const profession = person.Occupation;

      if (!accumulator[profession]) {
        accumulator[profession] = {
          profession,
          totalSleep: 0,
          count: 0,
        };
      }

      accumulator[profession].totalSleep += person["Sleep Duration"];
      accumulator[profession].count++;

      return accumulator;
    }, {});

  return Object.values(groupedData).map((p) => ({
    profession: p.profession,
    sleepDuration: (p.totalSleep / p.count).toFixed(2),
  }));
}

export function getSleepData(rows) {
  const groupedData = rows.reduce((accumulator, person) => {
    const age = person.Age;

    if (!accumulator[age]) {
      accumulator[age] = {
        age,
        totalSleep: 0,
        count: 0,
      };
    }

    accumulator[age].totalSleep += person["Sleep Duration"];
    accumulator[age].count++;

    return accumulator;
  }, {});

  return Object.values(groupedData).map((p) => ({
    age: p.age,
    sleepDuration: (p.totalSleep / p.count).toFixed(2),
  }));
}

export function getAvgSleep(rows) {
  const avgSleep = rows.reduce(
    (acc, person) => {
      acc.total += person["Sleep Duration"];
      acc.count++;

      return acc;
    },
    { total: 0, count: 0 },
  );

  return (avgSleep.total / avgSleep.count).toFixed(2);
}
