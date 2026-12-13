import { cn } from '../../utils/cn';

export function Input({ label, light, className, ...props }) {
  return (
    <div className={className}>
      {label && <label className={light ? 'label-light' : 'label'}>{label}</label>}
      <input className={light ? 'input-light' : 'input'} {...props} />
    </div>
  );
}

export function Textarea({ label, light, className, ...props }) {
  return (
    <div className={className}>
      {label && <label className={light ? 'label-light' : 'label'}>{label}</label>}
      <textarea rows={4} className={cn(light ? 'input-light' : 'input', 'resize-none')} {...props} />
    </div>
  );
}
