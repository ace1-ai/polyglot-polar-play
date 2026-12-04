import bear from "@/assets/bear.png";
import { AVATAR_TEAMS } from "@/lib/season-passes";

export function PlayerAvatar({ avatar, className = "h-12 w-12" }: { avatar: string; className?: string }) {
  const team = AVATAR_TEAMS.find((t) => t.id === avatar);
  return <img src={team?.image ?? bear} alt={team ? `${team.name} 아바타` : "북극곰 아바타"} width={256} height={256} className={`shrink-0 rounded-full object-contain ${className}`} />;
}