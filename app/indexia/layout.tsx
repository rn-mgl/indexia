import type { Metadata } from "next";
import { UserProvider } from "@/contexts/UserProvider";

export const metadata: Metadata = {
  title: {
    default: "Games",
    template: "%s | Indexia",
  },
  description: "Play Indexia algorithm races, place bets with play credits, and track your streak.",
};

const IndexiaLayout = (props: LayoutProps<"/indexia">) => {
  return <UserProvider>{props.children}</UserProvider>;
};

export default IndexiaLayout;
