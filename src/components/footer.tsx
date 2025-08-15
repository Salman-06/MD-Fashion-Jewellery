export default function Footer() {
  return (
    <footer className="w-full border-t border-border/40 py-8">
      <div className="container flex items-center justify-center text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MD Fashion Jewellery. All rights reserved.</p>
      </div>
    </footer>
  );
}
