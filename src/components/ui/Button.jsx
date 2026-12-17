import { Arrow } from './Icon.jsx';
import { Link } from '../../router/Router.jsx';

/**
 * Sister-site button. variant: primary | light | outline | outline-light | link.
 * `to` renders an internal router Link, `href` a plain <a>, otherwise a <button>.
 * `arrow` adds the sliding CTA arrow.
 */
export default function Button({ to, state, section, href, variant = 'primary', arrow = false, className = '', children, type = 'button', ...rest }) {
  const cls = variant === 'link' ? `link-line ${className}` : `btn btn-${variant} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  if (to)
    return (
      <Link to={to} state={state} section={section} className={cls} {...rest}>
        {content}
      </Link>
    );
  return href ? (
    <a href={href} className={cls} {...rest}>
      {content}
    </a>
  ) : (
    <button type={type} className={cls} {...rest}>
      {content}
    </button>
  );
}
