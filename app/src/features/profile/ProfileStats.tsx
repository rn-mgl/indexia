import type { ProfileStatsProps } from "@/interfaces/profile.interface";
import { formatNet } from "@/utils/activity.util";

const ProfileStats = (props: ProfileStatsProps) => {
  const { stats } = props;

  const cells = [
    { label: "Played", value: stats?.played.toLocaleString(), color: "text-text" },
    { label: "Won", value: stats?.won.toLocaleString(), color: "text-primary" },
    { label: "Lost", value: stats?.lost.toLocaleString(), color: "text-danger" },
    { label: "Net credits", value: stats && formatNet(stats.net), color: "text-accent" },
  ];

  return (
    <dl className="grid w-full grid-cols-2 gap-2 t:grid-cols-4">
      {cells.map((cell) => (
        <div key={cell.label} className="flex flex-col gap-1 rounded-lg bg-background p-3">
          <dt className="font-body text-xs text-text/50">{cell.label}</dt>
          <dd className={`font-mono text-lg font-medium tabular-nums ${cell.color}`}>{cell.value ?? "—"}</dd>
        </div>
      ))}
    </dl>
  );
};

export default ProfileStats;
