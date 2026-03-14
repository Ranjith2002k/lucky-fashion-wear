import { useState } from "react";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-20 lg:pt-24 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Get in Touch</p>
          <h1 className="font-display text-4xl md:text-5xl tracking-wider">Contact Us</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-4xl mx-auto">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="text-center py-12">
                <h3 className="font-display text-2xl mb-3">Thank You</h3>
                <p className="font-body text-sm text-muted-foreground">We'll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="font-body text-xs tracking-[0.15em] uppercase mb-2 block">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-2 font-body text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="font-body text-xs tracking-[0.15em] uppercase mb-2 block">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-2 font-body text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="font-body text-xs tracking-[0.15em] uppercase mb-2 block">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-2 font-body text-sm outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase py-4 hover:bg-accent transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <Mail size={18} className="mt-0.5 shrink-0" />
              <div>
                <h4 className="font-body text-xs tracking-[0.15em] uppercase mb-1">Email</h4>
                <p className="font-body text-sm text-muted-foreground">hello@luckfashion.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone size={18} className="mt-0.5 shrink-0" />
              <div>
                <h4 className="font-body text-xs tracking-[0.15em] uppercase mb-1">Phone</h4>
                <p className="font-body text-sm text-muted-foreground">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin size={18} className="mt-0.5 shrink-0" />
              <div>
                <h4 className="font-body text-xs tracking-[0.15em] uppercase mb-1">Location</h4>
                <p className="font-body text-sm text-muted-foreground">123 Fashion Avenue<br />New York, NY 10001</p>
              </div>
            </div>
            <div>
              <h4 className="font-body text-xs tracking-[0.15em] uppercase mb-3">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors"><Instagram size={20} /></a>
                <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-foreground transition-colors"><Facebook size={20} /></a>
                <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter size={20} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
