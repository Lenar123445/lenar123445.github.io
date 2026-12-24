const Status = {
    ACTIVE: 'active',
    COMPLETED: 'completed'
};

const StatusLabel = {
    [Status.ACTIVE]: 'Активна',
    [Status.COMPLETED]: 'Выполнена'
};

const statusBoards = [
    { name: 'Активные', value: Status.ACTIVE, class: 'active' },
    { name: 'Выполненные', value: Status.COMPLETED, class: 'completed' }
];

export { Status, StatusLabel, statusBoards };
