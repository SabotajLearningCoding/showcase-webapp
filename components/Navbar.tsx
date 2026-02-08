import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" className="font-bold">
          Showcase
        </Link>

        <nav className="flex gap-4 text-sm">
          <Link href="/feed">Feed</Link>
          <Link href="/chat">Chat</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/upload">Upload</Link>
        </nav>
      </div>
    </header>
  );
}
