export default function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="scale-90 ml-auto text-muted opacity-45 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-copy group-hover:opacity-100"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
        className="lucide lucide-move-up-right preview-icon"
      >
        <path d="M13 5h6v6" />
        <path d="M19 5 5 19" />
      </svg>
    </span>
  );
}
