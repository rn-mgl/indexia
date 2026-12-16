import { UserProvider } from "@/contexts/UserProvider";

const IndexiaLayout = (props: LayoutProps<"/indexia">) => {
  return <UserProvider>{props.children}</UserProvider>;
};

export default IndexiaLayout;
