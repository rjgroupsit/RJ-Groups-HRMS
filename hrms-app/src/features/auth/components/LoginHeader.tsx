import Image from "next/image";

/**
 * Corporate identity lockup displayed in the top-left of the HRMS landing page.
 */
export function LoginHeader() {
  return (
    <header className="flex items-center gap-4 sm:gap-5 lg:gap-6">
      <div className="shrink-0">
        <Image
          src="/images/logo/rj-groups-logo.png"
          alt="RJ Groups official company logo"
          width={985}
          height={1024}
          preload
          className="h-14 w-auto object-contain drop-shadow-[0_6px_18px_rgba(200,121,44,0.45)] sm:h-16 lg:h-[74px] xl:h-[84px] 2xl:h-[104px]"
        />
      </div>

      <div
        aria-hidden="true"
        className="h-12 w-px shrink-0 bg-gradient-to-b from-transparent via-[#F4D9A0]/60 to-transparent sm:h-14 lg:h-16 xl:h-[72px] 2xl:h-20"
      />

      <div className="min-w-0 space-y-0.5">
        <p className="font-serif text-xl font-bold leading-none tracking-[0.06em] text-[#F4D9A0] sm:text-2xl lg:text-[1.8rem] xl:text-[2.1rem] 2xl:text-[2.45rem]">
          RJ GROUPS
        </p>
        <p className="text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-[#F2E6D6]/90 sm:text-xs lg:text-[13px] xl:text-sm">
          Consultancy and Travel Agency
          <span className="block">Private Limited</span>
        </p>
      </div>
    </header>
  );
}
