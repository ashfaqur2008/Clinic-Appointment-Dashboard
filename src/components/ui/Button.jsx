/**
 * Reusable Button — demonstrates props, children and reusable UI.
 * variants: primary | secondary | danger | ghost
 */
const Button = ({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  onClick,
  className = '',
  ...rest
}) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`btn btn--${variant} ${className}`.trim()}
    {...rest}
  >
    {children}
  </button>
);

export default Button;
