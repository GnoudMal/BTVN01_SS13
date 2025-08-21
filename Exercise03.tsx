import React, { Component } from 'react';

interface User {
    id: number;
    name: string;
    address: string;
}

interface State {
    users: User[];
}

class Exercise03 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            users: [
                { id: 1, name: 'Lam Tung Duong', address: 'New York' },
                { id: 2, name: 'Nguyen Van A', address: 'London' },
                { id: 3, name: 'Nguyen Van B', address: 'Hanoi' },
            ],
        };
    }

    render() {
        const { users } = this.state;

        return (
            <div>
                <h2>Danh sách người dùng</h2>
                <table border={1} cellPadding={10} cellSpacing={0}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Tên</th>
                            <th>Địa chỉ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.address}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }
}

export default Exercise03;
