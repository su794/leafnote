interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={`btn btn-${variant} btn-${size} ${className}`}
            {...props}
        >   
            {children}
        </button>
    )
}