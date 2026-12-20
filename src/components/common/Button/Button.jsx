import { Link } from "react-router-dom";
import "./Button.css";

function Button({ children, to, href, variant = "primary", className = "", onClick, ...props }) {
  const classes = `button button-${variant} ${className}`;

  if (to) return <Link to={to} className={classes} onClick={onClick} {...props}>{children}</Link>;

  if (href) return <a href={href} className={classes} onClick={onClick} {...props}>{children}</a>;

  return <button type="button" className={classes} onClick={onClick} {...props}>{children}</button>;
}

export default Button;
