const apps = [
  ['Product list', 'Lit + React'],
  ['Product details', 'Lit + React'],
  ['Shopping cart', 'Vue'],
  ['Checkout', 'Lit + Angular'],
  ['My profile', 'Lit + React'],
];

export function MicroFrontendArchitecture() {
  return (
    <figure className="my-6 text-sm" aria-label="Shell and micro-apps">
      <div className="rounded-xl border border-blue-300 bg-blue-50 p-4 text-center dark:border-blue-800 dark:bg-blue-950/40">
        <div className="text-base font-semibold">Shell (TypeScript)</div>
        <div>Routing · Sign-in state · Cart</div>
      </div>
      <div className="flex justify-evenly gap-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">↓</span>
          <span>Properties<br />from the shell</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">↑</span>
          <span>Events<br />to the shell</span>
        </div>
      </div>
      <div className="rounded-xl border border-neutral-300 p-3 dark:border-neutral-700">
        <div className="mb-3 text-center font-medium">One active micro-app at a time</div>
        {apps.map(([name, framework]) => (
          <div
            key={name}
            className="mt-1 flex justify-between rounded-md bg-neutral-100 px-3 py-2 dark:bg-neutral-900"
          >
            <span>{name}</span>
            <span className="text-neutral-600 dark:text-neutral-400">{framework}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
