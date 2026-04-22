export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <p className="text-center text-muted text-sm">
        © {new Date().getFullYear()} MikoDes
      </p>
    </footer>
  );
}
