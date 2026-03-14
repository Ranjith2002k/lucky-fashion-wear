const AboutPage = () => (
  <main className="pt-20 lg:pt-24 min-h-screen">
    <div className="container mx-auto px-4 lg:px-8 py-16">
      {/* Hero */}
      <div className="text-center max-w-2xl mx-auto mb-20">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Our Story</p>
        <h1 className="font-display text-4xl md:text-5xl tracking-wider mb-6">Luck Fashion Wear</h1>
        <p className="font-body text-sm leading-relaxed text-muted-foreground">
          Born from a belief that style should be effortless, Luck Fashion Wear creates timeless pieces
          that transcend seasons. We blend contemporary design with traditional craftsmanship to deliver
          clothing that feels as exceptional as it looks.
        </p>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
        {[
          {
            title: "Craftsmanship",
            desc: "Every piece is meticulously crafted using premium materials sourced from the finest mills across Europe and Asia.",
          },
          {
            title: "Sustainability",
            desc: "We are committed to ethical production practices, using sustainable fabrics and ensuring fair wages throughout our supply chain.",
          },
          {
            title: "Timelessness",
            desc: "Our designs transcend fleeting trends. We create wardrobe foundations that remain relevant season after season.",
          },
        ].map((v) => (
          <div key={v.title} className="text-center">
            <h3 className="font-display text-xl tracking-wider mb-4">{v.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="bg-secondary p-10 md:p-16 text-center max-w-3xl mx-auto">
        <h2 className="font-display text-2xl md:text-3xl tracking-wider mb-6">Our Mission</h2>
        <p className="font-body text-sm leading-relaxed text-muted-foreground">
          To empower individuals through clothing that celebrates both simplicity and sophistication.
          We believe that when you feel confident in what you wear, you carry that confidence into
          every aspect of your life. Luck is not just a brand — it's a statement of quiet elegance.
        </p>
      </div>
    </div>
  </main>
);

export default AboutPage;
