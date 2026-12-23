import { type InputHTMLAttributes, useState } from 'react'

const toNumber = (text: string): number => {
  const parsed = parseFloat(text)
  return Number.isFinite(parsed) ? parsed : 0
}

export interface NumberFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'> {
  value: number
  onChange: (value: number) => void
}

/**
 * A number input you can actually clear.
 *
 * Binding `<input type="number" value={n}>` to a number state that coerces an
 * empty box to `0` (`parseFloat(v) || 0`) re-renders the field as "0" the
 * instant the last digit is deleted, so the 0 can never be removed. This keeps
 * what is typed as text, reports the parsed number upward (empty counts as 0),
 * and only rewrites the text when the value is changed from outside — a
 * slider, or an "apply to all months" button. On blur an empty box settles
 * back to the number it stands for.
 */
export function NumberField({ value, onChange, onBlur, ...rest }: NumberFieldProps) {
  const [text, setText] = useState(String(value))
  const [seen, setSeen] = useState(value)

  // The value moved without us typing it: show it. (Adjusting state during
  // render is React's documented pattern for deriving state from props.)
  if (value !== seen) {
    setSeen(value)
    if (toNumber(text) !== value) setText(String(value))
  }

  return (
    <input
      {...rest}
      type="number"
      value={text}
      onChange={(event) => {
        setText(event.target.value)
        onChange(toNumber(event.target.value))
      }}
      onBlur={(event) => {
        if (text.trim() === '') setText(String(value))
        onBlur?.(event)
      }}
    />
  )
}
