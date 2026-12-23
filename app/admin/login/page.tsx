import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { isAdmin, isAdminConfigured } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="min-h-[70vh]">
      <section className="mx-auto max-w-md px-6 py-20">
        <p className="eyebrow">Ägare</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Logga in</h1>

        {isAdminConfigured() ? (
          <div className="mt-8"><LoginForm /></div>
        ) : (
          <p className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5 leading-7 text-slate-400">
            Admin är inte aktiverat. Sätt <code>ADMIN_PASSWORD</code> och <code>ADMIN_SESSION_SECRET</code> (minst 32 tecken) som miljövariabler på servern.
          </p>
        )}
      </section>
    </main>
  );
}
