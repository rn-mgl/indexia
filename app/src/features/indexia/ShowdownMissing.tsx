import Link from "next/link";

// For a round whose game this version of the site doesn't have.
const ShowdownMissing = () => (
  <div className="fade-in flex w-full flex-col items-center justify-center gap-4 p-8">
    <p className="font-header text-lg font-bold text-text">This game is no longer available.</p>
    <Link href="/indexia" className="rounded-lg bg-primary p-2.5 font-body text-xs font-bold text-background">
      See all games
    </Link>
  </div>
);

export default ShowdownMissing;
