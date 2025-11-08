import React from "react";


type Props = React.InputHTMLAttributes<HTMLInputElement> & {
label?: string;
};


export default function Input({ label, ...rest }: Props) {
return (
<label className="flex items-center gap-2">
{label && <span className="text-sm">{label}</span>}
<input {...rest} className="border px-2 py-1 rounded" />
</label>
);
}