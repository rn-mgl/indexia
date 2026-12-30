import Link from "next/link";
import Logo from "@/components/global/Logo";
import PlayCreditsBadge from "@/components/global/PlayCreditsBadge";
import SortingPreview from "@/components/sorting/SortingPreview";
import { FLEET_ALGORITHM_OPTIONS } from "@/configs/fleet.config";
import { GAMES } from "@/configs/game.config";
import { MAZE_ALGORITHM_OPTIONS } from "@/configs/maze.config";
import { ROUTE_ALGORITHM_OPTIONS } from "@/configs/route.config";
import { SEARCH_ALGORITHM_OPTIONS } from "@/configs/search.config";
import { SNAKE_ALGORITHM_OPTIONS } from "@/configs/snake.config";
import { SORTING_ALGORITHM_OPTIONS } from "@/configs/sorting.config";
import { TILES_ALGORITHM_OPTIONS } from "@/configs/tiles.config";

const MULTIPLIERS = [
  ...SORTING_ALGORITHM_OPTIONS,
  ...Object.values(SEARCH_ALGORITHM_OPTIONS).flat(),
  ...Object.values(MAZE_ALGORITHM_OPTIONS).flat(),
  ...SNAKE_ALGORITHM_OPTIONS,
  ...FLEET_ALGORITHM_OPTIONS,
  ...TILES_ALGORITHM_OPTIONS,
  ...ROUTE_ALGORITHM_OPTIONS,
].map((option) => option.multiplier);

const STATS = [
  { label: "per round", value: "5 min" },
  { label: "game modes", value: GAMES.length },
  { label: "top payout", value: `${Math.max(...MULTIPLIERS)}×` },
];

const Hero = () => {
  const algorithmCards = SORTING_ALGORITHM_OPTIONS.map((option) => (
    <div
      key={option.id}
      className="bg-background p-2 gap-4 border-text/20 w-full border rounded-lg flex flex-row items-start justify-between"
    >
      <div className="flex flex-col text-nowrap w-32">
        <p className="font-header font-medium text-text">{option.label}</p>
      </div>

      <div className="w-full max-w-56"><SortingPreview algorithm={option.id} /></div>
    </div>
  ));

  const stats = STATS.map((stat) => (
    <div key={stat.label} className="flex items-start justify-start flex-col text-text">
      <p className="font-mono text-lg">{stat.value}</p>
      <p className="opacity-50 text-xs">{stat.label}</p>
    </div>
  ));

  return (
    <div className="w-full h-full flex flex-col items-center justify-start">
      <div className="w-full h-full max-w-(--breakpoint-l-s) flex flex-col items-center justify-between relative">
        <div className="aspect-square w-full max-w-96 bg-surface rounded-full absolute blur-3xl -z-10"></div>

        <div className="w-full flex flex-row items-center justify-between text-sm p-4 l-s:text-base">
          <Logo />

          <div className="flex flex-row items-center justify-between gap-4 font-body text-xs l-s:text-sm">
            <Link href="/auth/login" className="text-text/50">
              Sign in
            </Link>
            <Link
              href="/auth/register"
              className="p-2 rounded-lg bg-primary text-background font-medium"
            >
              Sign up
            </Link>
          </div>
        </div>

        <div className="flex flex-row items-center justify-between gap-8 p-4 w-full">
          <div className="font-header flex flex-col gap-4  w-full">
            <p className="text-text font-bold text-3xl t:text-4xl l-s:text-5xl">
              Bet on the code
              <br />
              that <span className="text-primary">runs faster.</span>
            </p>

            <p className="text-sm text-text/50 font-light l-s:text-base">
              Sorting races, maze escapes, snakes, sea battles and 2048. Wager
              virtual credits on programming algorithms and find out how good
              your instincts really are.
            </p>

            <div className="flex flex-row items-center gap-4 font-body text-sm font-medium t:max-w-(--breakpoint-m-s)">
              <Link
                href="/auth/register"
                className="w-full p-2 rounded-lg bg-primary text-background font-medium text-center"
              >
                Create free account
              </Link>
              <Link
                href="/auth/login"
                className="w-fit text-nowrap text-text/50 border border-text/50 p-2 rounded-lg px-4 text-center"
              >
                Sign In
              </Link>
            </div>

            <p className="text-xs text-text/40 font-light">
              200 free credits on signup · no real money, ever
            </p>
          </div>

          <div className="w-full hidden t:flex bg-surface p-4 rounded-xl border border-text/10 h-full flex-col items-start justify-between gap-4 text-xs">
            <div className="items-start justify-start gap-2 w-full h-full grid grid-cols-1 ">
              {algorithmCards}
            </div>
          </div>
        </div>

        <div></div>
      </div>

      <div className="w-full p-4 border-t border-t-text/30 flex flex-col gap-4 items-center">
        <div
          className="w-full h-full max-w-(--breakpoint-l-s) flex flex-col items-start 
                        justify-between relative t:justify-start gap-4 t:flex-row t:items-center"
        >
          <div className="flex flex-row items-center justify-between relative t:justify-start t:gap-8 w-full t:w-fit">
            {stats}
          </div>

          <PlayCreditsBadge />
        </div>
      </div>

      <div className="aspect-square w-full max-w-72 bg-primary/5 rounded-full bottom-0 right-0 absolute blur-3xl -z-10"></div>
    </div>
  );
};

export default Hero;
