import StatCard from '../components/StatCard';
import MachineCard from '../components/MachineCard';

export default function Home() {
  const machines = [
    { name: 'Stamper Alpha', status: 'Running', output: 1250, efficiency: 83 },
    { name: 'Stamper Beta', status: 'Running', output: 1180, efficiency: 79 },
    { name: 'Stamper Gamma', status: 'Maintenance', output: 0, efficiency: 0 },
    { name: 'Stamper Delta', status: 'Running', output: 1320, efficiency: 88 },
    { name: 'Stamper Epsilon', status: 'Idle', output: 0, efficiency: 0 },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
  <header className="text-center mb-12">
    <h1 className="text-5xl font-extrabold text-yellow-400">ForgeFlow</h1>
    <p className="text-lg text-gray-400 mt-2">Production Control System</p>
  </header>

  {/* Stat Cards */}
  <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
    <StatCard title="Total Output Today" value="3,750" subtitle="Units produced" icon="output" />
    <StatCard title="Active Machines" value="3/5" subtitle="Currently running" icon="output" />
    <StatCard title="Overall Efficiency" value="50%" subtitle="" icon="efficiency" />
    <StatCard title="Raw Materials" value="85%" subtitle="Stock level" icon="materials" />
  </section>

  {/* Machine Overview */}
  <h2 className="text-3xl font-bold text-yellow-300 mb-6">Machine Overview</h2>
  <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
    {machines.map((m, idx) => (
      <MachineCard key={idx} {...m} />
    ))}
  </section>

  {/* Control Buttons */}
  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {[
      { label: '🛠 Machine Control' },
      { label: '📦 Raw Materials' },
      { label: '💰 Sales Reports' },
      { label: '📈 Production Analytics' }
    ].map((item, i) => (
      <div
        key={i}
        className="bg-gray-800 hover:bg-yellow-600 transition duration-200 p-6 rounded-lg text-center font-semibold text-lg shadow-lg cursor-pointer"
      >
        {item.label}
      </div>
    ))}
  </section>
</div>

  );
}
