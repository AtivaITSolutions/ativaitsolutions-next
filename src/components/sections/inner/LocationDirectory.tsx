"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight, CaretDown, MapPin, MagnifyingGlass } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { groupByState, getServices, type Location } from "@/lib/locations";
import { Caption } from "@/components/ui/Bits";
import { MountFade } from "@/components/sections/inner/PageHero";

const GREEN = "var(--color-green)";
const REVEAL = ease.reveal as unknown as [number, number, number, number];
const pad = "px-[15px] md:px-[30px] xl:px-[60px]";

const inView = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { type: "tween" as const, ease: REVEAL, duration: 0.8 },
};

/** Styled native <select>: theme-matched pill with a chevron. */
function Select({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  disabled?: boolean;
}) {
  return (
    <label className="flex w-full flex-col gap-2">
      <span className="t-p14-lh20-m text-black-50">{label}</span>
      <div className={`relative ${disabled ? "opacity-50" : ""}`}>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="t-p16-lh24 h-[58px] w-full cursor-pointer appearance-none rounded-2xl border border-black-10 bg-white !text-dark-black px-5 pr-12 outline-none transition-colors duration-300 focus:border-[var(--color-green)] disabled:cursor-not-allowed"
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <CaretDown size={18} className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-dark-black" />
      </div>
    </label>
  );
}

/* ---------------------------------------------------------------- Hero + filter */
function FilterHero({ locations }: { locations: Location[] }) {
  const router = useRouter();
  const services = useMemo(() => getServices(locations), [locations]);
  // The service step only appears once there is more than one service; with a
  // single service it is implicit, so the flow stays State -> City like now.
  const multiService = services.length > 1;

  const [service, setService] = useState(multiService ? "" : services[0] ?? "");
  const [state, setState] = useState("");
  const [citySlug, setCitySlug] = useState("");

  const states = useMemo(() => {
    const scoped = service ? locations.filter((l) => l.service === service) : locations;
    const names = [...new Set(scoped.map((l) => l.state))].sort((a, b) => a.localeCompare(b));
    return names.map((s) => ({ value: s, label: s }));
  }, [locations, service]);

  const cities = useMemo(() => {
    if (!state) return [];
    return locations
      .filter((l) => l.state === state && (!service || l.service === service))
      .sort((a, b) => a.city.localeCompare(b.city))
      .map((l) => ({ value: l.slug, label: l.city }));
  }, [locations, state, service]);

  const go = () => {
    if (citySlug) router.push(`/locations/${citySlug}`);
  };

  const stateStep = multiService ? "Step 2: State" : "Step 1: State";
  const cityStep = multiService ? "Step 3: City" : "Step 2: City";

  return (
    <section className={`flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white pt-[150px] pb-[70px] md:pt-[178px] ${pad}`}>
      <MountFade className="flex w-full flex-col items-center gap-10">
        <div className="flex w-full max-w-[860px] flex-col items-center gap-6 text-center">
          <Caption dot={GREEN}>Local SEO by location</Caption>
          <h1 className="t-h2-120 w-full text-center">Find trusted SEO services in your location</h1>
          <p className="t-p20-lh30 max-w-[620px] text-black-70">
            Pick your state and city to see how Ativa helps businesses near you rank in Google Maps, win the Map Pack and turn local searches into customers.
          </p>
        </div>

        {/* filter card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "tween", ease: REVEAL, duration: 1, delay: 0.5 }}
          className="flex w-full max-w-[760px] flex-col gap-5 rounded-3xl bg-white p-6 md:p-8"
        >
          <div className={`grid grid-cols-1 gap-4 ${multiService ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {multiService ? (
              <Select
                label="Step 1: Service"
                value={service}
                onChange={(v) => {
                  setService(v);
                  setState("");
                  setCitySlug("");
                }}
                options={services.map((s) => ({ value: s, label: s }))}
                placeholder="Select service"
              />
            ) : null}
            <Select
              label={stateStep}
              value={state}
              onChange={(v) => {
                setState(v);
                setCitySlug("");
              }}
              options={states}
              placeholder="Select state"
            />
            <Select
              label={cityStep}
              value={citySlug}
              onChange={setCitySlug}
              options={cities}
              placeholder={state ? "Select city" : "Select a state first"}
              disabled={!state}
            />
          </div>
          <button
            type="button"
            onClick={go}
            disabled={!citySlug}
            className="group flex h-[58px] w-full items-center justify-center gap-3 rounded-2xl bg-dark-black transition-opacity duration-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <MagnifyingGlass size={20} color="white" />
            <span className="t-p16-lh24-sb text-white">View location page</span>
            <ArrowUpRight size={18} color="white" className="transition-transform duration-500 group-enabled:group-hover:rotate-45" />
          </button>
        </motion.div>
      </MountFade>
    </section>
  );
}

/* ---------------------------------------------------------------- Grouped list */
function Directory({ locations }: { locations: Location[] }) {
  const groups = useMemo(() => groupByState(locations), [locations]);

  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-16 pb-[120px] md:gap-20 md:pb-[160px] ${pad}`}>
      <div className="flex w-full flex-col items-start gap-5">
        <Caption dot={GREEN}>Browse all locations</Caption>
        <h2 className="t-h3-64">{locations.length} cities and counting</h2>
      </div>

      {groups.map((g) => (
        <div key={g.state} className="flex w-full flex-col gap-7">
          <div className="flex items-center justify-between gap-4 border-b border-black-10 pb-5">
            <div className="flex items-center gap-3">
              <h3 className="t-h5-sb !text-dark-black">{g.state}</h3>
              {g.stateCode ? <span className="t-p14-lh20-m rounded-full bg-off-white px-3 py-1 text-black-50">{g.stateCode}</span> : null}
            </div>
            <span className="t-p16-lh24 text-black-50">
              {g.locations.length} {g.locations.length === 1 ? "city" : "cities"}
            </span>
          </div>

          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {g.locations.map((l, i) => (
              <motion.div
                key={l.slug}
                {...inView}
                transition={{ type: "tween", ease: REVEAL, duration: 0.7, delay: (i % 3) * 0.06 }}
              >
                <Link
                  href={`/locations/${l.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-6 transition-colors duration-500 hover:bg-dark-black"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black-10 transition-colors duration-500 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
                      <MapPin size={18} weight="fill" className="text-dark-black" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <p className="t-p20-lh36 !leading-tight transition-colors duration-500 group-hover:text-white">{l.city}</p>
                      <span className="t-p14-lh20 transition-colors duration-500 group-hover:text-white-60">{l.service}</span>
                    </div>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-off-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-white">
                    <ArrowUpRight size={16} className="text-dark-black" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

/** /locations — directory with State -> City filter and a crawlable grouped list. */
export function LocationDirectory({ locations }: { locations: Location[] }) {
  return (
    <div className="flex w-full flex-col items-center">
      <FilterHero locations={locations} />
      <Directory locations={locations} />
    </div>
  );
}
