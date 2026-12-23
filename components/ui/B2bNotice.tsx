export default function B2bNotice({ className = "" }: { className?: string }) {
  return (
    <p role="note" className={`text-sm leading-6 text-slate-400 ${className}`}>
      <span className="mr-2 rounded-md bg-blue-500/10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-400">B2B</span>
      Vi säljer endast till företag och organisationer – inte till privatpersoner.
    </p>
  );
}
