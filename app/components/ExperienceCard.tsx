import { motion } from "framer-motion";
import { fadeIn } from "@/utils/motion";
import BrandText from "./BrandText";

interface ExperienceCardProps {
  experience: {
    title: string;
    company_name: string;
    date: string;
    url?: string;
    points: string[];
    lead?: boolean;
  };
  index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  index,
}) => {
  return (
    <motion.div
      variants={fadeIn("up", "tween", index * 0.1, 0.6)}
      className="relative pl-8"
    >
      <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-gold" />
      {experience.lead && (
        <span className="eyebrow block mb-1">current</span>
      )}
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3
          className={`font-display ${
            experience.lead ? "text-[22px]" : "text-[19px]"
          }`}
        >
          {experience.title}
        </h3>
        {experience.url ? (
          <a
            href={experience.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:underline text-[15px]"
          >
            <BrandText>{experience.company_name}</BrandText>
          </a>
        ) : (
          <span className="text-gold text-[15px]">
            <BrandText>{experience.company_name}</BrandText>
          </span>
        )}
        <span className="font-mono text-[12px] text-muted">
          {experience.date}
        </span>
      </div>
      <ul
        className={`mt-3 space-y-1.5 text-muted leading-[1.6] ${
          experience.lead ? "text-[15px]" : "text-[14px]"
        }`}
      >
        {experience.points.map((point, i) => (
          <li key={i}>
            <BrandText>{point}</BrandText>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default ExperienceCard;
