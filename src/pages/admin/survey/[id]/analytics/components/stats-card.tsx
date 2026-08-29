interface StatsCardProps {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
}

const StatsCard = ({
  title,
  value,
  description,
  icon: Icon,
}: StatsCardProps) => {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>
        </div>

        <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50">
          <Icon className="size-5 text-blue-600" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;