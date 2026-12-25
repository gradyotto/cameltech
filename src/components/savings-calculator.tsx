import { useState } from "react";
import { RotateCcw, ArrowRight } from "lucide-react";
import { services } from "@/lib/services";
import { ConsultationLink } from "./consultation-link";
const settings = [
  { label: "People doing this task", min: 1, max: 50, value: 3 },
  { label: "Hours per person each week", min: 0, max: 40, value: 5 },
  { label: "Hourly cost per person", min: 1, max: 200, value: 30 },
  { label: "Percent of those hours AI could save", min: 0, max: 100, value: 70 },
];
export function Calculator({ interest }: { interest: import("@/lib/services").Interest }) {
  const [values, set] = useState(settings.map((s) => s.value));
  const hours = (values[0]! * values[1]! * 52 * values[3]!) / 100;
  const format = (v: number) => v.toLocaleString("en-US", { maximumFractionDigits: 1 });
  return (
    <section id="savings" className="ct-wrap ct-grid">
      <div>
        <small>Time savings calculator</small>
        <h2>What could you get back?</h2>
        {settings.map(({ min, max, label }, i) => (
          <label key={label}>
            <span className="ct-row">
              {label}
              <b>
                {i === 2 ? "$" : ""}
                {values[i]}
                {i === 3 ? "%" : ""}
              </b>
            </span>
            <input
              type="range"
              min={min}
              max={max}
              step={i === 1 ? 0.5 : 1}
              value={values[i]}
              onChange={(e) => set(values.map((v, j) => (i === j ? Number(e.target.value) : v)))}
            />
          </label>
        ))}
        <button onClick={() => set(settings.map((s) => s.value))}>
          <RotateCcw size={15} /> Reset estimates
        </button>
      </div>
      <div className="ct-result">
        <small>Estimated annual impact</small>
        <div aria-live="polite">
          <h2>{format(hours)} hours</h2>
          <p>
            That’s {format(hours / 8)} eight-hour days, worth about{" "}
            <strong>${format(hours * values[2]!)}</strong> in staff time.
          </p>
        </div>
        <p>
          Based on 52 weeks. This estimates the value of time freed up, before setup and software
          costs. Actual cash savings may differ.
        </p>
        <ConsultationLink interest={interest} location="calculator">
          {interest === "unsure" ? "Talk through your estimate" : services[interest].cta} <ArrowRight size={18} />
        </ConsultationLink>
      </div>
    </section>
  );
}
