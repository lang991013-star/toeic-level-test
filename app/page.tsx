import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col items-center justify-center gap-8 px-6 py-12">
        <div className="w-full rounded-2xl bg-white p-8 shadow-lg dark:bg-zinc-900">
          <div className="flex flex-col items-center gap-6 text-center">
            <h1 className="text-3xl font-bold text-black dark:text-zinc-50">
              TOEIC Level Test
            </h1>
            <p className="text-lg leading-7 text-zinc-600 dark:text-zinc-400">
              토익 실력을 간단하게 확인해보세요
            </p>
            <Link
              href="/test"
              className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-black px-6 text-base font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              테스트 시작
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
