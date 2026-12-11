import Icon from "./Icon";

// Google Play download button (drawn in CSS, no third-party badge image).
export default function StoreButton({ href, label, small = false }) {
  return (
    <a
      className={`store-btn${small ? " store-btn--small" : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="googlePlay" size={small ? 20 : 26} />
      <span>{label}</span>
    </a>
  );
}
