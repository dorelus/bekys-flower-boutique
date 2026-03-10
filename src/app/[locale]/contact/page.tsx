import { Mail, MapPin, Phone } from "lucide-react";
import { setRequestLocale } from "next-intl/server";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">📬</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            We&apos;d love to hear from you! Reach out for orders, questions, or just to say hello.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Email */}
          <div className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-card border border-border/50">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Email Us</h3>
            <p className="text-muted-foreground">
              hello@bekysflowers.com
            </p>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-card border border-border/50">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Call Us</h3>
            <p className="text-muted-foreground">
              (555) 123-4567
            </p>
          </div>

          {/* Address */}
          <div className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-card border border-border/50">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Visit Us</h3>
            <p className="text-muted-foreground">
              123 Bloom Street<br />
              Flower City, FC 12345
            </p>
          </div>
        </div>

        <div className="mt-12 p-8 rounded-xl bg-secondary/30 text-center">
          <h3 className="font-semibold text-foreground mb-2">Store Hours</h3>
          <p className="text-muted-foreground">
            Monday - Friday: 9am - 6pm<br />
            Saturday: 10am - 5pm<br />
            Sunday: Closed
          </p>
        </div>
      </div>
    </div>
  );
}
