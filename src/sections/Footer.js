
import Logo from '@/assets/logo.svg'
import Twiter from '@/assets/social-x.svg'
import Instagram from '@/assets/social-instagram.svg'
import Youtube from '@/assets/social-youtube.svg'

export const Footer = () => {
  return (
    <footer className="py-5 border-t border-white/15">
      <div className="flex max-lg:flex-col lg:items-center gap-8 lg:flex-1">
      <div className="flex gap-2 items-center lg:flex-1">
          <Logo className="h-6 w-6" />
          <div className="font-medium">AI Start Up Landing Page</div>
        </div>
        <nav className="flex max-lg:flex-col lg:items-center gap-5 lg:flex-1 lg:justify-center">
          <a href='#' className="text-white/70 hover:text-white text-xs md:text-sm transition">Home</a>
          <a href='#' className="text-white/70 hover:text-white text-xs md:text-sm transition">About</a>
          <a href='#' className="text-white/70 hover:text-white text-xs md:text-sm transition">Testimonial</a>
          <a href='#' className="text-white/70 hover:text-white text-xs md:text-sm transition">Pricing</a>
          <a href='#' className="text-white/70 hover:text-white text-xs md:text-sm transition">Contact</a>
        </nav>
        <div className="flex gap-5 lg:flex-1 lg:items-center lg:justify-end">
          <Twiter className="text-white/40 hover:text-white transition cursor-pointer" />
          <Instagram className="text-white/40 hover:text-white transition cursor-pointer" />
          <Youtube className="text-white/40 hover:text-white transition cursor-pointer" />
        </div>
      </div>
    </footer>
  );
};
