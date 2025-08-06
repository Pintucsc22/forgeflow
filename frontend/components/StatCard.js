import { ArrowTrendingUpIcon, CubeIcon, CpuChipIcon } from '@heroicons/react/24/outline';

const icons = {
  output: ArrowTrendingUpIcon,
  materials: CubeIcon,
  efficiency: CpuChipIcon,
};

export default function StatCard({ title, value, subtitle, icon }) {
  const Icon = icons[icon] || ArrowTrendingUpIcon;

  return (
    <div className="bg-[#111827] p-5 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-sm text-gray-400">{title}</h4>
        <Icon className="h-5 w-5 text-yellow-500" />
      </div>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
  );
}
