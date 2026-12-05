import { ClaudeCodeIcon } from "../icon/ClaudeCodeIcon";

const motto = {
  quote: (
    <>
      {"Rome wasn't built in a day, but they didn't have claude code"}
      <ClaudeCodeIcon
        width={16}
        height={16}
        aria-hidden="true"
        className="mx-1 inline-block shrink-0 -translate-y-px align-middle"
      />
      {"back then :)"}
    </>
  ),
  attribution: "quote by me",
};

export function Motto() {
  return (
    <figure className="fixed inset-x-0 bottom-0 z-30 flex flex-col gap-0.5 border-t bg-background/90 px-4 py-3 font-sans backdrop-blur md:flex-row md:items-baseline md:justify-between md:gap-8 md:px-8 xl:inset-x-auto xl:right-8 xl:bottom-8 xl:w-64 xl:flex-col xl:items-end xl:gap-2 xl:border-0 xl:bg-transparent xl:p-0 xl:text-right xl:backdrop-blur-none 2xl:right-12 2xl:w-72">
      <blockquote className="text-xs leading-snug font-medium tracking-tight text-pretty text-white sm:text-sm">
        &ldquo;{motto.quote}&rdquo;
      </blockquote>
      <span
        aria-hidden="true"
        className="hidden h-px w-4 bg-white/30 xl:block"
      />
      <figcaption className="shrink-0 text-xs text-muted-foreground">
        {motto.attribution}
      </figcaption>
    </figure>
  );
}
