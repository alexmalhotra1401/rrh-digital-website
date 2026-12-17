/** Labelled underline field (sister-site .field-label / .field-input), with hint + error wiring. */
export default function Field({ id, label, optional, hint, error, as = 'input', children, className = '', ...props }) {
  const Tag = as;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label flex items-baseline justify-between gap-3">
        <span>
          {label}
          {!optional && (
            <span className="req" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {optional && <span className="text-xs font-normal tracking-normal text-graphite">Optional</span>}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        aria-required={optional ? undefined : true}
        className="field-input"
        {...props}
      >
        {children}
      </Tag>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-graphite">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.8125rem] font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
