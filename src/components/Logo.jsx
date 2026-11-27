// MJ logo used in the navbar and footer. To use your own logo, replace client/public/assets/logo.svg
// (or change LOGO_SRC to e.g. '/assets/logo.png').
export const LOGO_SRC = '/assets/logo.svg';

export default function Logo({ size = 40, className = '' }) {
  return <img src={LOGO_SRC} width={size} height={size} alt="MJ logo" className={`mj-logo ${className}`} />;
}
