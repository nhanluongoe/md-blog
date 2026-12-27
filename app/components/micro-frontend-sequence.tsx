const sequences = {
  details: {
    title: 'Product details sequence',
    participants: ['Shell', 'Lit element', 'React app'],
    messages: [
      ['Shell', 'Lit element', 'Set shellContext and appData'],
      ['Lit element', 'React app', 'Render with productId and shellContext'],
      ['React app', 'Lit element', 'Call onAddToCart(productId)'],
      ['Lit element', 'Shell', 'Dispatch cart-item-add-requested'],
      ['Shell', 'Lit element', 'Update the cart, dispatchEvent() returns true'],
      ['Lit element', 'React app', 'onAddToCart() returns true, show the message'],
    ],
  },
  loading: {
    title: 'First visit to the product details page',
    participants: ['Shell', 'Loader', 'Micro-app server'],
    messages: [
      ['Shell', 'Loader', 'Load product-details using its manifest URL'],
      ['Loader', 'Micro-app server', 'Fetch the manifest'],
      ['Micro-app server', 'Loader', 'Return the manifest'],
      ['Loader', 'Micro-app server', 'Import main.js after validating the manifest'],
      ['Micro-app server', 'Loader', 'Return main.js'],
      ['Loader', 'Shell', 'Create <product-details> and return it'],
    ],
  },
};

export function MicroFrontendSequence({
  sequence = 'details',
}: {
  sequence?: keyof typeof sequences;
}) {
  const { title, participants, messages } = sequences[sequence];
  return (
    <figure className="my-6 text-center text-sm" aria-label={title}>
      <div className="grid grid-cols-3 gap-1">
        {participants.map((name) => (
          <div key={name} className="rounded-lg bg-blue-50 py-2 font-medium dark:bg-blue-950">
            {name}
          </div>
        ))}
      </div>
      <div className="relative pb-6">
        <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3">
          {participants.map((name) => (
            <div key={name} className="mx-auto border-l border-dashed border-neutral-400" />
          ))}
        </div>
        {messages.map(([from, to, label]) => {
          const start = participants.indexOf(from);
          const end = participants.indexOf(to);
          return (
            <div
              key={label}
              className="relative pt-5"
              style={{
                marginLeft: `${((Math.min(start, end) + 0.5) / participants.length) * 100}%`,
                width: `${(Math.abs(end - start) / participants.length) * 100}%`,
              }}
            >
              <span className="sr-only">{from} to {to}: </span>
              <div className="mx-1 pb-1 text-xs leading-5 [overflow-wrap:anywhere] sm:text-sm">
                {label}
              </div>
              <div aria-hidden="true" className="relative border-t border-current">
                <div
                  className={`absolute -top-1 size-2 border-t border-r ${
                    start < end ? 'right-0 rotate-45' : 'left-0 -rotate-135'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
