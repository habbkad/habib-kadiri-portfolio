import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Github, Linkedin, Send, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    const mailtoLink = `mailto:habkad97@gmail.com?subject=${subject}&body=${body}`;

    window.open(mailtoLink, "_blank");

    toast({
      title: "Email draft opened",
      description: "Your default mail app should open with your message.",
    });

    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "habkad97@gmail.com",
      href: "mailto:habkad97@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+49 152 5733 0014",
      href: "tel:+4915257330014",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Berlin, Germany",
      href: null,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View Profile",
      href: "https://github.com/habbkad",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect",
      href: "https://www.linkedin.com/in/habib-kadiri-b1237a188",
    },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="section-heading mb-12">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 className="mt-3 font-bold text-foreground">Let’s build something useful</h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted-foreground">
            I’m open to product engineering roles and thoughtful collaborations. Send a note and tell me what you’re working on.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <div className="space-y-7 lg:col-span-2">
            <div>
              <h3 className="text-xl font-semibold text-foreground">Reach me directly</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">Berlin, Germany · Available for remote collaboration</p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const IconComponent = item.icon;
                const content = (
                  <div className="group flex items-center gap-4 border-t border-border py-4">
                    <div className="rounded-md bg-primary/10 p-2 transition-colors group-hover:bg-primary/15">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="flex items-center gap-1 font-medium text-foreground">
                        {item.value}
                        {item.href?.startsWith("http") && <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={index}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <Card className="rounded-lg border-border/70 bg-card shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Send me a message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input
                      aria-label="Your name"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="border-border/50 focus:border-primary transition-colors"
                    />
                    <Input
                      aria-label="Your email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-border/50 focus:border-primary transition-colors"
                    />
                  </div>
                  <Textarea
                    aria-label="Your message"
                    name="message"
                    placeholder="Tell me about your project or just say hello..."
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="border-border/50 focus:border-primary transition-colors resize-none"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-md shadow-none"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
