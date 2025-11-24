import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Heart, Award } from "lucide-react";
import heroImage from "@/assets/hero-nails.jpg";
import serviceManicure from "@/assets/service-manicure.jpg";
import servicePedicure from "@/assets/service-pedicure.jpg";
import serviceAcrylic from "@/assets/service-acrylic.jpg";

const Index = () => {
  const services = [
    {
      title: "Manicure",
      description: "Classic to gel manicures with expert nail care and polish application",
      image: serviceManicure,
      link: "/services#manicure",
    },
    {
      title: "Pedicure",
      description: "Relaxing pedicure services with massage and beautiful polish finishes",
      image: servicePedicure,
      link: "/services#pedicure",
    },
    {
      title: "Acrylics & Gel",
      description: "Long-lasting acrylic and gel nail extensions with stunning designs",
      image: serviceAcrylic,
      link: "/services#acrylics",
    },
  ];

  const features = [
    {
      icon: Sparkles,
      title: "Premium Products",
      description: "We use only the highest quality polishes and products for lasting results",
    },
    {
      icon: Heart,
      title: "Relaxing Experience",
      description: "Enjoy our spa-like atmosphere designed for your ultimate relaxation",
    },
    {
      icon: Award,
      title: "Expert Technicians",
      description: "Our certified nail technicians have years of experience and training",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-4 z-10">
          <div className="max-w-2xl space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-tight">
              Beautiful Nails,<br />
              <span className="text-primary">Every Time</span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 font-light">
              Luxury manicure & pedicure services in a relaxing atmosphere.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild variant="hero" size="lg">
                <Link to="/booking">Book Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Welcome to Bella Luxe Nails
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Experience the perfect blend of luxury and relaxation at our premier nail salon. 
              Our expert technicians are dedicated to providing you with beautiful, healthy nails 
              in a clean and welcoming environment. From classic manicures to intricate nail art, 
              we offer personalized services tailored to your style.
            </p>
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Our Signature Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose from our range of professional nail care services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="overflow-hidden hover-lift border-border shadow-soft hover:shadow-elegant transition-smooth"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-smooth"
                  />
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-2xl font-display font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                  <Button asChild variant="link" className="p-0 h-auto">
                    <Link to={service.link}>Learn More →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="hero" size="lg">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary shadow-elegant">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Ready for Beautiful Nails?
            </h2>
            <p className="text-lg text-muted-foreground">
              Book your appointment today and experience the Bella Luxe difference
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Button asChild variant="hero" size="lg">
                <Link to="/booking">Book Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
