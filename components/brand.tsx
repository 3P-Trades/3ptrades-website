import Image from "next/image";
import Link from "@/components/designs/site";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="3P Trades home">
      <Image src="/mark.svg" alt="" width={40} height={44} loading="eager" />
      3P Trades
    </Link>
  );
}
