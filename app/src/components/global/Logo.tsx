import Image from "next/image";
import Link from "next/link";
import { SITE_LOGO_URL } from "@/configs/site.config";

const Logo = () => {
  return (
    <Link href="/" className="flex flex-row items-center gap-2">
      <Image src={SITE_LOGO_URL} alt="" width={28} height={28} loading="eager" unoptimized />
      <p className="text-text font-header font-bold">
        index<span className="text-primary">ia</span>
      </p>
    </Link>
  );
};

export default Logo;
