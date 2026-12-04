// Période des fêtes : du 1er décembre au 2 janvier inclus
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 2);
}
