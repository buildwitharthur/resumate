import { Logo } from "@/shared/components/ui/logo";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <h1>
        <Logo className="h-12" priority />
      </h1>
    </main>
  );
}
