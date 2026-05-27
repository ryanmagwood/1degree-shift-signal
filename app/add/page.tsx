import NavBar from "@/components/NavBar";
import AddOrgForm from "@/components/AddOrgForm";

export default function AddPage() {
  return (
    <main className="min-h-screen bg-[#07070a] text-[#EEEDF3]">
      <NavBar />
      <section className="mx-auto max-w-5xl px-6 py-10 sm:py-12">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-[#121217] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">Add</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Add a new signal</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#EEEDF3]/80">
              Create a new organization profile and populate the key advisory signal fields for the platform.
            </p>
          </div>
          <AddOrgForm />
        </div>
      </section>
    </main>
  );
}
