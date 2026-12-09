type AddressType = {
    // Поля обязательные, потому что они есть у каждого адреса в HW1.
    street: string;
    city: string;
};

type UserType = {
    // Поля пользователя обязательные, это также помогает типизировать key и отображаемые данные.
    id: number;
    name: string;
    age: number;
    address: AddressType;
};

type UserListPropsType = {
    // Сделал users обязательным: компонент вызывает map и ожидает массив.
    users: UserType[];
};

export const UserList = ({ users }: UserListPropsType) => (
    <div id={'hw01-users'}>
        <h2>User List:</h2>
        <ul>
            {users.map((user) => (
                <li key={user.id} id={`hw01-user-${user.id}`}>
                    <strong>{user.name}</strong> (Age: {user.age}) <strong>Address:</strong>{' '}
                    {user.address.street}, {user.address.city} {/* Показываем вложенный адрес; комментарий больше не выводится как текст. */}
                </li>
            ))}
        </ul>
    </div>
);
