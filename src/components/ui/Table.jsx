import { cn } from '../../utils/cn';

export function Table({ headers, children, className }) {
  return (
    <div className={cn('overflow-x-auto rounded-2xl border border-white/10 bg-ink-800/60', className)}>
      <table className="w-full min-w-[640px] border-collapse">
        <thead className="bg-white/[0.04]">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="table-head">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Row({ children }) {
  return <tr className="table-row">{children}</tr>;
}

export function Cell({ children, className }) {
  return <td className={cn('table-cell', className)}>{children}</td>;
}
