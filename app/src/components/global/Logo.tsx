import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/">
      <p className="text-text font-header font-bold">
        index<span className="text-primary">ia</span>
      </p>
    </Link>
  );
};

export default Logo;
