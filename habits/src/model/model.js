export class HabitModel {
  constructor(initialData = []) {
    this.habits = [...initialData];
  }

  addHabit(habit) {
    this.habits.push(habit);
  }

  deleteHabit(id) {
    this.habits = this.habits.filter((h) => h.id !== id);
  }

  updateHabit(updatedHabit) {
    const index = this.habits.findIndex((h) => h.id === updatedHabit.id);
    if (index !== -1) {
      this.habits[index] = updatedHabit;
    }
  }

  getHabits(filter = "all") {
    if (filter === "all") return this.habits;
    return this.habits.filter((h) => h.status === filter);
  }
}
