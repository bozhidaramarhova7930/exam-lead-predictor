import { useId, type CSSProperties } from 'react';
import { MAX_RATE, MIN_RATE } from '../domain/calculator';

interface RateSliderProps {
  label: string;
  value: number;
  valueText: string;
  onChange: (value: number) => void;
}

export function RateSlider({ label, value, valueText, onChange }: RateSliderProps) {
  const id = useId();
  return (
    <div className="rate">
      <label htmlFor={id}>{label}</label>
      <div className="rate__track" style={{ '--fill': `${value}%` } as CSSProperties}>
        <input
          id={id}
          type="range"
          min={MIN_RATE}
          max={MAX_RATE}
          step={0.01}
          value={value}
          aria-valuetext={valueText}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </div>
      <output className="rate__value" htmlFor={id}>
        {valueText}
      </output>
    </div>
  );
}
