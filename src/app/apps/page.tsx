import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">1日1アプリ - 100日チャレンジ</h1>
      <ul className="list-disc pl-6">
        <li>
          <Link
            href="/apps/day-01-calculator"
            className="text-indigo-600 underline"
          >
            Day 01 - シンプル電卓
          </Link>
        </li>
      </ul>
    </main>
  );
}
