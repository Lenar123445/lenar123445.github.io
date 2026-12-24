export class HabitPresenter {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    this.filter = "all";
    view.bindAdd(this.handleAdd);
    view.bindDelete(this.handleDelete);
    view.bindEdit(this.handleEdit);
    view.bindFilter(this.handleFilter);
    view.bindToggleStatus(this.handleToggleStatus);
    this.render();
  }

  render() {
    this.view.renderHabits(this.model.getHabits(this.filter));
  }

  handleToggleStatus = (id) => {
    const habit = this.model.getHabits().find((item) => item.id === id);
    if (!habit) return;
    this.model.updateHabit({
      ...habit,
      status: habit.status === "active" ? "completed" : "active",
    });
    this.render();
  };

  handleAdd = (habit) => {
    this.model.addHabit(habit);
    this.render();
  };

  handleDelete = (id) => {
    this.model.deleteHabit(id);
    this.render();
  };

  handleEdit = ({ id, name, description, symbol, status }) => {
    const habit = this.model.getHabits().find((item) => item.id === id);
    if (!habit) return;
    this.model.updateHabit({
      ...habit,
      name,
      description,
      symbol: symbol ?? habit.symbol,
      status: status ?? habit.status,
    });
    this.render();
  };

  handleFilter = (status) => {
    this.filter = status;
    this.render();
  };
}
