import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findAlgorithm } from "@/configs/visualization.config";
import VisualizationView from "@/features/visualization/VisualizationView";

export async function generateMetadata(
  props: PageProps<"/indexia/visualization/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const algorithm = findAlgorithm(slug);

  return {
    title: algorithm ? `${algorithm.name} Visualization` : "Visualization",
    description: algorithm?.description,
  };
}

const Page = async (props: PageProps<"/indexia/visualization/[slug]">) => {
  const { slug } = await props.params;

  if (!findAlgorithm(slug)) notFound();

  return <VisualizationView key={slug} slug={slug} />;
};

export default Page;
