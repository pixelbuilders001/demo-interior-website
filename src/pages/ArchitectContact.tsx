import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ArchitectContact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    email: "",
    phone: "",
    firmName: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Thank you for reaching out. We will be in touch shortly to discuss collaboration.");
    setFormData({
      fullName: "",
      address: "",
      email: "",
      phone: "",
      firmName: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 bg-foreground text-background">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-background/50 mb-4">
              For Global Architects
            </p>
            <h1 className="text-4xl md:text-5xl font-medium mb-6 text-background">
              Collaborate With Us
            </h1>
            <p className="text-lg text-background/70 leading-relaxed">
              We partner with international architecture firms to execute their 
              design vision in India. Tell us about your firm and upcoming projects.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-xs tracking-widest uppercase">
                  Full Name *
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="h-12 border-border bg-transparent focus:ring-1 focus:ring-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="firmName" className="text-xs tracking-widest uppercase">
                  Architect / Firm Name (Optional)
                </Label>
                <Input
                  id="firmName"
                  name="firmName"
                  type="text"
                  value={formData.firmName}
                  onChange={handleChange}
                  className="h-12 border-border bg-transparent focus:ring-1 focus:ring-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="text-xs tracking-widest uppercase">
                  Address *
                </Label>
                <Textarea
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="border-border bg-transparent focus:ring-1 focus:ring-foreground resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs tracking-widest uppercase">
                  Email ID *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="h-12 border-border bg-transparent focus:ring-1 focus:ring-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-xs tracking-widest uppercase">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="h-12 border-border bg-transparent focus:ring-1 focus:ring-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs tracking-widest uppercase">
                  Project or Collaboration Details (Optional)
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your upcoming projects in India..."
                  className="border-border bg-transparent focus:ring-1 focus:ring-foreground resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="architectural"
                size="xl"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Collaboration Inquiry"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ArchitectContact;
