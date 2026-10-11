import Layout from "@/components/Layout";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <section className="bg-gradient-to-b from-coral-500/20 via-cream-100 to-cream-50 py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground mb-10">
              Whether you have a question, want to partner with us, or just want to say hello — we'd love to hear from you.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-coral-500 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">hello@thrivewellness.co</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-coral-500 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <p className="text-muted-foreground">(206) 555-0187</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-coral-500 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Main Office</p>
                  <p className="text-muted-foreground">1425 4th Avenue, Suite 200<br />Seattle, WA 98101</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-coral-500 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Office Hours</p>
                  <p className="text-muted-foreground">Mon–Fri: 8:00 AM – 6:00 PM PST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-10">
            {submitted ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <p className="text-2xl font-semibold text-coral-600 mb-2">Thank you!</p>
                  <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-semibold text-foreground mb-2">Send us a message</h2>
                <input type="text" placeholder="Your name" required className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-coral-500 focus:ring-2 focus:ring-coral-400/20 transition-all" />
                <input type="email" placeholder="Email address" required className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-coral-500 focus:ring-2 focus:ring-coral-400/20 transition-all" />
                <select className="w-full appearance-none border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-coral-500 focus:ring-2 focus:ring-coral-400/20 text-muted-foreground">
                  <option>General Inquiry</option>
                  <option>Membership Question</option>
                  <option>Corporate Wellness</option>
                  <option>Partnership</option>
                  <option>Press & Media</option>
                </select>
                <textarea placeholder="Your message" rows={4} required className="w-full border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-coral-500 focus:ring-2 focus:ring-coral-400/20 transition-all resize-none" />
                <button type="submit" className="w-full bg-terracotta-500 text-white rounded-full py-3 font-medium hover:bg-terracotta-600 transition-all duration-300">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
