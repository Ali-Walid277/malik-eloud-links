function BrandHeader() {
  return (
    <header className="flex flex-col items-center text-center">
      {/* Brand Logo */}
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-primary/40 bg-black p-1">
        <img src="/logo.jpg" alt="logo" />
      </div>

      {/* Brand Name */}
      <h1 className="font-serif text-4xl font-semibold tracking-[0.12em] text-text">
        MALIK EL OUD
      </h1>

      {/* Divider */}
      <div className="my-4 flex items-center gap-3">
        <span className="h-px w-12 bg-primary/50" />
        <span className="h-2 w-2 rotate-45 border border-primary" />
        <span className="h-px w-12 bg-primary/50" />
      </div>

      {/* Subtitle */}
      <p className="text-xs tracking-[0.4em] text-muted">LUXURY PERFUMES</p>

      <p className="mt-5 text-lg text-text" dir="rtl">
        اكتشف عالم العطور الفاخرة
      </p>
    </header>
  );
}

export default BrandHeader;
