import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 py-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-md bg-gradient-to-tr from-primary to-indigo-500" />
            <span className="text-lg font-bold tracking-tight">ABM EdTech</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Empowering learners with industry-ready internships and practical courses.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-primary">Home</a></li>
            <li><a href="/internship" className="hover:text-primary">Internship</a></li>
            <li><a href="/courses" className="hover:text-primary">Courses</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail size={16}/> <a href="mailto:contact@abmedtech.com" className="hover:text-primary">contact@abmedtech.com</a></li>
            <li className="flex items-center gap-2"><Phone size={16}/> <a href="tel:+1234567890" className="hover:text-primary">+1 (234) 567-890</a></li>
            <li className="flex items-center gap-2"><MapPin size={16}/> 123 Learning Ave, Bengaluru, IN</li>
          </ul>
          <div className="flex items-center gap-3 mt-4">
            <a href="#" aria-label="Twitter" className="p-2 rounded-md hover:bg-muted"><Twitter size={18}/></a>
            <a href="#" aria-label="LinkedIn" className="p-2 rounded-md hover:bg-muted"><Linkedin size={18}/></a>
            <a href="#" aria-label="GitHub" className="p-2 rounded-md hover:bg-muted"><Github size={18}/></a>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto py-4 text-xs text-muted-foreground flex items-center justify-between">
          <span>© {new Date().getFullYear()} ABM EdTech. All rights reserved.</span>
          <span>Built with ❤️ for learners.</span>
        </div>
      </div>
    </footer>
  );
}
