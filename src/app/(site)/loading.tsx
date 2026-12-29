import { BrandMark } from "@/components/ui/BrandMark";

export default function Loading() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <BrandMark className="route-loading__mark" />
      <span className="route-loading__bar" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
