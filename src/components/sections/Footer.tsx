
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full pb-16 text-sm text-slate sm:pb-0 space-y-6">
      <div className="space-y-4 leading-relaxed">
        <p className="font-medium text-green/80 italic border-l-2 border-green/50 pl-4 py-1">
          &ldquo;Architecting scalable solutions and building the future, one line of
          code at a time.&rdquo;
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between pt-4 border-t border-lightest-navy/60 text-xs text-slate">
        <p>&copy; {currentYear} All rights reserved.</p>
        <p>Rajshahi, Bangladesh</p>
      </div>
    </footer>
  );
};

export default Footer;
