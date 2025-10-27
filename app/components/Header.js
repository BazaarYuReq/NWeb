import Link from "next/link";

export default function Header() {
  return (
    <div className="gap-[40px] flex bg-blue-500 text-purple-500 w-[100vw] h-[5vh] items-center justify-end">
      <Link
        href="/"
        className=" border-5 border-color-black-500 rounded-2xl px-[6px] bg-white"
      >
        Home
      </Link>
      <Link
        href="/about"
        className="border-5 border-color-black-500 rounded-2xl px-[6px] bg-white"
      >
        About
      </Link>
      <Link
        href="/skills"
        className="border-5 border-color-black-500 rounded-2xl px-[6px] bg-white"
      >
        Skills
      </Link>
    </div>
  );
}
