import type { LivignoTraining } from "@/data/livigno-trainings";

type TrainingDetailsProps = {
  training: LivignoTraining;
  panelId?: string;
};

export function TrainingDetails({
  training,
  panelId = "livigno-training-panel",
}: TrainingDetailsProps) {
  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={`tab-${training.id}`}
      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/60 ring-1 ring-slate-100 sm:p-8"
    >
      <h2 className="text-xl font-bold tracking-tight text-[#0c1e3d] sm:text-2xl">
        {training.name}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        {training.lead}
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        {training.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-10 space-y-8 border-t border-slate-100 pt-8">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#0c1e3d]">
            Dla kogo
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {training.dlaKogo}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#0c1e3d]">
            Organizacja tygodnia / zajęć
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {training.organizacja}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#0c1e3d]">
            Warunki
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {training.warunki}
          </p>
        </div>
      </div>
    </div>
  );
}
