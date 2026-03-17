import styles from './Slider.module.css';

interface SliderProps {
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  showValue?: boolean;
  onChange: (value: number) => void;
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  showValue = true,
  onChange,
}: SliderProps) {
  return (
    <div className={styles.container}>
      {label && <span className={styles.label}>{label}</span>}
      <input
        className={styles.input}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {showValue && <span className={styles.value}>{value}</span>}
    </div>
  );
}
