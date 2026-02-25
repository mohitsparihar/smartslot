import { Input } from './input'

export function CalendarInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <Input type="date" {...props} />
}
