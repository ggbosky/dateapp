export default function StepHeader({ title, subtitle }) {
  return (
    <div className="mb-5 animate-fadeUp">
      <h2 className="step-title">{title}</h2>
      {subtitle && <p className="mt-2 text-wine-600/80">{subtitle}</p>}
    </div>
  );
}
