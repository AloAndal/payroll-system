export default function EmployeesPage() {
  const employees = [
    { id: 1, name: "Juan Dela Cruz", position: "Software Engineer" },
    { id: 2, name: "Maria Santos", position: "HR Manager" },
    { id: 3, name: "Pedro Reyes", position: "Accountant" },
  ];

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Employees</h1>
      <table className="w-full border border-gray-300 rounded-lg overflow-hidden shadow">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border-b text-left">ID</th>
            <th className="p-3 border-b text-left">Name</th>
            <th className="p-3 border-b text-left">Position</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="hover:bg-gray-50">
              <td className="p-3 border-b">{emp.id}</td>
              <td className="p-3 border-b">{emp.name}</td>
              <td className="p-3 border-b">{emp.position}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
