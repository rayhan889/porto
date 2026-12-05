import Dither from "@/components/Dither";

export const HeroDither = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-128 mask-[linear-gradient(to_bottom,#000_0%,#000_30%,transparent_100%)]"
    >
      <Dither
        backgroundColor="transparent"
        waveColor="#3f3f46"
        colorNum={3}
        pixelSize={3}
        waveSpeed={0.03}
        scale={0.8}
        mouseRadius={0.35}
        trail={0.6}
        clickRipple={true}
      />
    </div>
  );
};
