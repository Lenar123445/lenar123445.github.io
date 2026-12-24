export const initialHabits = [
  ["Утренняя зарядка", "10 минут после пробуждения", "dumbbell", true],
  ["Выпить воду", "8 стаканов за день", "droplets", true],
  ["Чтение", "20 страниц перед сном", "book-open", false],
  ["Прогулка", "Пройти 8 000 шагов", "footprints", true],
  ["Медитация", "5 минут в тишине", "leaf", false],
].map(([name, description, symbol, done], i) => ({
  id: String(i),
  name,
  description,
  symbol,
  status: done ? "completed" : "active",
}));
