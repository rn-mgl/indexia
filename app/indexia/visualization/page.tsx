import type { Metadata } from "next";
import VisualizationList from "@/features/visualization/VisualizationList";

export const metadata: Metadata = {
  title: "Visualization",
  description: "Watch every algorithm on Indexia work, one explained step at a time, on your own values.",
  alternates: {
    canonical: "/indexia/visualization",
  },
};

const Page = () => {
  return <VisualizationList />;
};

export default Page;
