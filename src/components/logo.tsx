export function Logo({ className = "size-12" }: { className?: string }) {
  return <img src="/favicon.svg" alt="" className={`${className} rounded-2xl`} />;
}
