import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const initialUsers = [
  { id: 1, name: "Admin User", email: "admin@test.com", phone: "010111", birthdate: "1990-01-01", role: "admin" },
  { id: 2, name: "Regular User", email: "user@test.com", phone: "012222", birthdate: "1995-05-12", role: "user" },
  { id: 3, name: "Moderator Pro", email: "mod@test.com", phone: "015555", birthdate: "1988-10-20", role: "moderator" },
];

export default function UsersList() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState(initialUsers);

  const handleSearch = () => {
    setUsers(initialUsers.filter(u => u.email.toLowerCase().includes(search.toLowerCase())));
  };

  const reset = () => { { setSearch(""); setUsers(initialUsers); } };

  // الـ Logic بتاع الألوان المطلوب
  const getBadge = (role) => {
    if (role === 'admin') return <Badge className="bg-red-500">Admin</Badge>;
    if (role === 'moderator') return <Badge className="bg-yellow-400 text-black">Moderator</Badge>;
    return <Badge className="bg-green-500">User</Badge>;
  };

  return (
    <div className="p-10 max-w-4xl mx-auto space-y-6 bg-white rounded-xl shadow-md border">
      <h2 className="text-xl font-bold">Users</h2>
      <div className="flex gap-2">
        <Input placeholder="email" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Button onClick={handleSearch} className="bg-teal-700">Search</Button>
        {/* Conditional Rendering: الزرار يظهر فقط عند البحث */}
        {search !== "" && <Button variant="outline" onClick={reset}>Reset</Button>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {users.map(u => (
          <Card key={u.id} className="pt-6">
            <CardContent className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full bg-gray-200" />
              {getBadge(u.role)}
              <p className="font-bold">{u.name}</p>
              <p className="text-sm text-gray-500">{u.email}</p>
              <p className="text-sm text-gray-500">{u.phone}</p>
              <p className="text-sm text-gray-400 text-xs">{u.birthdate}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}