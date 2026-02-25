import * as React from 'react'

export const Table = (props: React.TableHTMLAttributes<HTMLTableElement>) => <table className="w-full text-sm" {...props} />
export const Th = (props: React.ThHTMLAttributes<HTMLTableCellElement>) => <th className="border-b p-3 text-left" {...props} />
export const Td = (props: React.TdHTMLAttributes<HTMLTableCellElement>) => <td className="border-b p-3" {...props} />
