interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function Button({children, className, content}: ButtonProps) {
  return <button className={className}>{children}</button>
}