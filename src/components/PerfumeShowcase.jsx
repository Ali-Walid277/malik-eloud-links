function PerfumeShowcase() {
  return (
    <section className="mt-10 text-center">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
        <img
          src="/perfume2.jpg"
          alt="MALIK EL OUD Perfume"
          className=" w-full object-cover"
        />

        <div className="px-5 py-6">
          <p className="text-xs tracking-[0.3em] text-primary">
            THE ART OF PERFUMERY
          </p>

          <h2 className="mt-3 font-serif text-2xl text-text">
            Discover Your Signature Scent
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted" dir="rtl">
            لأن لكل شخص بصمة خاصة، اكتشف عطرك الذي يعبر عنك.
          </p>
        </div>
      </div>
    </section>
  );
}

export default PerfumeShowcase;
