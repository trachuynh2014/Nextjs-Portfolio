import MotifGlyph from "./marks/MotifGlyph";

interface SectionEyebrowProps {
  glyph: "terminal" | "commit" | "graph" | "stack" | "chip" | "signal";
  children: React.ReactNode;
}

const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  glyph,
  children,
}) => {
  return (
    <p className="section-sub-text flex items-center gap-2">
      <MotifGlyph variant={glyph} className="text-gold shrink-0" />
      {children}
    </p>
  );
};

export default SectionEyebrow;
