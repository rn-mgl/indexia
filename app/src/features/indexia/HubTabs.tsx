"use client";

import { VISUALIZATION_PATH } from "@/configs/visualization.config";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HubTabs = () => {
  const pathname = usePathname();
  const isVisualization = pathname.startsWith(VISUALIZATION_PATH);

  const tabs = [
    { label: "Games", href: "/indexia", isActive: pathname === "/indexia" },
    { label: "Visualization", href: VISUALIZATION_PATH, isActive: isVisualization },
  ];

  return (
    <nav aria-label="Sections" className="w-full px-4">
      <div className="flex w-full flex-row gap-6 border-b border-text/10">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={tab.isActive ? "page" : undefined}
            className={`-mb-px border-b-2 py-2 font-header text-sm font-medium transition-colors duration-200 ${tab.isActive ? "border-primary text-text" : "border-transparent text-text/50 hover:text-text"}`}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default HubTabs;
