import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

const AuthLayout = (props: LayoutProps<"/auth">) => props.children;

export default AuthLayout;
