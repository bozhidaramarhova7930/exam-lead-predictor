import { useId, type ReactNode } from 'react';

interface ControlProps {
  id: string;
  'aria-invalid': boolean;
  'aria-describedby': string | undefined;
}

interface FieldProps {
  label: string;
  error?: string | undefined;
  children: (control: ControlProps) => ReactNode;
}

/** A label, a control and the control's error message, linked for screen readers. */
function Field({ label, error, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        'aria-invalid': error !== undefined,
        'aria-describedby': error === undefined ? undefined : errorId,
      })}
      {error !== undefined && (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface SelectFieldProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; text: string }[];
  icon?: ReactNode;
  onChange: (value: T) => void;
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  icon,
  onChange,
}: SelectFieldProps<T>) {
  return (
    <Field label={label}>
      {(control) => (
        <div className={icon ? 'select select--with-icon' : 'select'}>
          {icon}
          <select
            {...control}
            value={value}
            onChange={(event) => onChange(event.target.value as T)}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.text}
              </option>
            ))}
          </select>
          <svg className="select__arrows" viewBox="0 0 12 18" aria-hidden="true">
            <path d="M2 6.500 6 2.500l4 4M2 11.500l4 4 4-4" />
          </svg>
        </div>
      )}
    </Field>
  );
}

interface TextFieldProps {
  label: string;
  value: string;
  error?: string | undefined;
  onChange: (value: string) => void;
}

export function DateField({ label, value, error, onChange }: TextFieldProps) {
  return (
    <Field label={label} error={error}>
      {(control) => (
        <input
          {...control}
          type="date"
          max="9999-12-31"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </Field>
  );
}

export function MoneyField({
  label,
  value,
  error,
  symbol,
  onChange,
}: TextFieldProps & { symbol: string }) {
  return (
    <Field label={label} error={error}>
      {(control) => (
        <div className="money">
          <span className="money__symbol" aria-hidden="true">
            {symbol}
          </span>
          <input
            {...control}
            type="number"
            min="0"
            step="any"
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
        </div>
      )}
    </Field>
  );
}
