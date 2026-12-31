import React from "react";
import type { Metadata } from "next";
import ProfileView from "@/features/profile/ProfileView";

export const metadata: Metadata = {
  title: "Profile",
  description: "Your Indexia profile, your record and every round you have played.",
  robots: {
    index: false,
    follow: false,
  },
};

const Page = () => {
  // Reading the page number from the address needs a boundary to build.
  return (
    <React.Suspense>
      <ProfileView />
    </React.Suspense>
  );
};

export default Page;
