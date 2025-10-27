import Image from "next/image";
import Link from "next/link";

interface HeaderProps {}
const Logo: React.FC<HeaderProps> = () => {
  return (
    <Link href="/" className="flex items-center gap-1 font-bold text-2xl">
      <Image
        src="/images/logo/Mirrorspace.svg"
        alt="logo"
        width={117}
        height={34}
        style={{ width: "auto", height: "auto" }}
        quality={100}
        priority={true}
        className="dark:hidden"
      />
      <Image
        src="/images/logo/Mirrorspace.svg"
        alt="logo"
        width={160}
        height={50}
        style={{ width: "auto", height: "auto" }}
        quality={100}
        className="dark:block hidden"
      />
      MIRRORSPACE
    </Link>
  );
};

export default Logo;
