export function FoodDot({ type, className = "" }: { type: string; className?: string }) {
  const border = type === "veg" ? "border-veg" : type === "egg" ? "border-amber-500" : "border-nonveg";
  const dot = type === "veg" ? "bg-veg" : type === "egg" ? "bg-amber-500" : "bg-nonveg";
  return (
    <span aria-label={type === "veg" ? "Vegetarian" : "Non-vegetarian"}
      className={`inline-flex h-4 w-4 items-center justify-center border ${border} ${className}`}>
      <span className={`h-2 w-2 rounded-full ${dot}`} />
    </span>
  );
}
