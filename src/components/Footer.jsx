function Footer() {
  return (
    <footer className="mt-14 pb-6 text-center">
      <div className="mx-auto mb-5 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-primary/40" />
        <span className="h-2 w-2 rotate-45 border border-primary" />
        <span className="h-px w-10 bg-primary/40" />
      </div>

      <p className="font-serif text-lg tracking-widest text-text">
        MALIK EL OUD
      </p>

      <p className="mt-3 text-xs text-muted" dir="rtl">
        شكرًا لزيارتكم، يسعدنا تواصلكم معنا
      </p>

      <p className="mt-5 text-[11px] text-muted">
        © {new Date().getFullYear()} MALIK EL OUD. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
