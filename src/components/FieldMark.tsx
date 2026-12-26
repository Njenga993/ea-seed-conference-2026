// The logo mark drawn in code, so it can take any colour or size.
import { GOLD_SEED, MARK } from "../data/fieldMark";

const FieldMark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="-148 -152 296 296" aria-hidden="true">
    <path fill="currentColor" d={MARK} />
    <path className="field-gold" d={GOLD_SEED} />
  </svg>
);

export default FieldMark;
