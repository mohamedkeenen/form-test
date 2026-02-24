import ClientForm from "./components/ClientForm";

export default function Home() {
  return (
    <main className="min-h-screen text-white font-sans selection:bg-white selection:text-black flex justify-center">
      <div className="w-full max-w-2xl px-6">
        <ClientForm />
      </div>
    </main>
  );
}
