export default function MachineCard({ name, status, output, efficiency }) {
  const statusColor = {
    Running: 'text-green-400',
    Maintenance: 'text-yellow-400',
    Idle: 'text-gray-400',
  }[status];

  return (
    <div className="bg-[#111827] p-4 rounded-lg shadow">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-lg font-semibold">{name}</h3>
        <span className={`text-sm ${statusColor}`}>{status}</span>
      </div>
      <p className="text-sm">Today's Output: <span className="font-bold">{output}</span></p>
      <p className="text-sm">Efficiency: <span className="font-bold text-blue-400">{efficiency}%</span></p>
    </div>
  );
}
