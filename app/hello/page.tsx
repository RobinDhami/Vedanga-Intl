import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hello Robin Dhami | Vedanga International School',
};

export default function HelloPage() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4">
      <h1 className="text-center text-4xl font-bold text-gray-900 sm:text-5xl">
        Hello Robin Dhami
      </h1>
    </main>
  );
}
