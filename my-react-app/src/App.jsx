import React, { useState, useMemo, useCallback } from "react";
import UserList from "./components/UserList";

export default function App() {
    const [count, setCount] = useState(0);
    const [search, setSearch] = useState("");

    const allUsers = [
        { id: 1, name: "Данило" },
        { id: 2, name: "Валентина" },
        { id: 3, name: "Сергій" },
        { id: 4, name: "Інна" },
        { id: 5, name: "Володимир" },
    ];

    const filteredUsers = useMemo(() => {
        console.log("🧮 Фільтрація користувачів...");
        return allUsers.filter((user) =>
            user.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [search]);

    const handleSelect = useCallback((user) => {
        alert(`Вибрано: ${user.name}`);
    }, []);

    return (
        <div className="p-6 max-w-md mx-auto space-y-4">
            <h1 className="text-xl font-bold">Демонстрація мемоізації в React</h1>

            {/* Лічильник */}
            <div className="space-x-2">
                <button
                    onClick={() => setCount((c) => c + 1)}
                    className="px-3 py-1 bg-blue-500 text-white rounded"
                >
                    Збільшити
                </button>
                <span>Клік: {count}</span>
            </div>

            {/* Пошук */}
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Пошук користувача..."
                className="border p-2 w-full rounded"
            />

            {/* Список */}
            <UserList users={filteredUsers} onSelect={handleSelect} />
        </div>
    );
}