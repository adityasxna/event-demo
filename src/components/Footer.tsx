import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary/5 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TechSummit 2025
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              The premier technology and innovation conference bringing together industry leaders and innovators.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Information</h4>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:info@techsummit2025.com" className="hover:text-primary transition-colors">
                  info@techsummit2025.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+15551234567" className="hover:text-primary transition-colors">
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span>San Francisco, CA 94103</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Event Details</h4>
            <div className="space-y-2 text-muted-foreground">
              <p><strong className="text-foreground">Date:</strong> March 15-17, 2025</p>
              <p><strong className="text-foreground">Venue:</strong> San Francisco Convention Center</p>
              <p><strong className="text-foreground">Time:</strong> 9:00 AM - 6:00 PM Daily</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-muted-foreground">
          <p>&copy; 2025 TechSummit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
