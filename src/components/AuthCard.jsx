import { t } from "@/lib/text";

// The white box around the login and the register form
export default function AuthCard({ title, text, onSubmit, children }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-10">
      <form
        onSubmit={onSubmit}
        className="w-full space-y-5 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
      >
        <div>
          <h1 className="text-2xl font-extrabold text-ink">{t(title)}</h1>
          <p className="mt-1 text-sm text-ink/60">{t(text)}</p>
        </div>
        {children}
      </form>
    </main>
  );
}
