export default function Button({ className = "", ...props }) {
  return (
    <button
      type="button"
      className={`rounded-full border-[1.5px] border-line px-5 py-2.5 font-semibold transition-[scale,background-color,color] duration-150 ease-out motion-safe:active:scale-[.97] ${className}`}
      {...props}
    />
  );
}
