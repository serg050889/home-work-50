import React, { memo } from "react";

const UserList = ({ users, onSelect }) => {
    console.log("🔄 Ререндер UserList");

    return (
        <ul className="list-disc pl-5">
            {users.map((user) => (
                <li
                    key={user.id}
                    onClick={() => onSelect(user)}
                    className="cursor-pointer hover:text-blue-500"
                >
                    {user.name}
                </li>
            ))}
        </ul>
    );
};

export default memo(UserList);