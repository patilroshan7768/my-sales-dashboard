import React from "react";


type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
children: React.ReactNode;
};


export default function Button({ children, className = "", ...rest }: Props) {
return (
<button {...rest} className={`px-3 py-1 rounded ${className}`}>
{children}
</button>
);
}