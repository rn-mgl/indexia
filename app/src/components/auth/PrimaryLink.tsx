import Link from "next/link";
import type { PrimaryLinkProps } from "@/interfaces/auth.interface";

const PrimaryLink = (props: PrimaryLinkProps) => (
  <Link href={props.href} className="w-full p-2 rounded-lg bg-primary text-background font-bold text-center">
    {props.label}
  </Link>
);

export default PrimaryLink;
