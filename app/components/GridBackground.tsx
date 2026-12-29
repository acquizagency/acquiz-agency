// Petit fond quadrillé du haut de la LP et de la page d'accueil.
export default function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.05]"
      style={{
        backgroundImage:
          "linear-gradient(#332D2D 1px, transparent 1px), linear-gradient(90deg, #332D2D 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}
    />
  );
}
