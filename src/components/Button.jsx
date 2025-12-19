import { Link } from "react-router-dom";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/60";

const variantStyles = {
  primary:
    "bg-accent text-white shadow-[0_20px_45px_-30px_rgba(240,91,34,0.8)] hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-28px_rgba(240,91,34,0.9)]",
  outline:
    "border border-slate-300 text-slate-900 hover:border-accent hover:text-accent",
  dark: "bg-primary text-white hover:-translate-y-0.5",
};

const Button = ({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...props
}) => {
  const classes = `${baseStyles} ${variantStyles[variant] || ""} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
