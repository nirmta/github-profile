import Image from "next/image";

export function Loader() {
  return <Image src="/github-cat.gif" alt="Next.js logo" width={400} height={80} priority />;
}
