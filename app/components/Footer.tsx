import DragonMark from "./marks/DragonMark";

const Footer = () => {
  return (
    <footer className="paddingX max-w-7xl mx-auto py-10 flex items-center justify-between border-t border-line">
      <DragonMark className="text-gold opacity-60" size={22} />
      <span className="font-mono text-[12px] text-muted">
        Toronto - Ontario
      </span>
    </footer>
  );
};

export default Footer;
