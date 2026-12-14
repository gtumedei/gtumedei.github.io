import { A } from "@solidjs/router"
import { pages, personalLinks } from "content-collections"
import { animate } from "motion"
import { onMount } from "solid-js"
import Meta from "~/components/meta"
import PageAvatar from "~/components/page-avatar-icon"
import { SearchTrigger } from "~/components/search"
import { button } from "~/components/ui/button"
import { Keymaster } from "~/lib/achievements/helpers"
import {
  headingImageAnimation,
  homepageNavAnimation,
  verticalHeadingAnimation,
} from "~/lib/animation"
import ContentIcon from "~/lib/content-icons"
import tooltip from "~/lib/directives/tooltip"
import TablerArrowNarrowRight from "~icons/tabler/arrow-narrow-right"
import TablerBarrierBlock from "~icons/tabler/barrier-block"

const HomePage = () => {
  onMount(() => {
    animate([headingImageAnimation(), verticalHeadingAnimation(), homepageNavAnimation()])
  })

  tooltip
  return (
    <>
      <Meta description="My personal website." />
      <WipAlert />
      <section class="w-full flex flex-col items-center text-center px-6 mt-auto">
        <Keymaster>
          <PageAvatar class="h-full w-full backface-hidden absolute inset-0" data-motion="image">
            <img src="/profile.png" alt="Profile image" class="bg-neutral/5 rounded-full" />
          </PageAvatar>
        </Keymaster>
        <h1 class="font-heading text-4xl sm:text-5xl mb-1.5" data-motion="heading">
          Gianni Tumedei
        </h1>
        <h2 class="text-xl text-on-base/70" data-motion="heading">
          @gtumedei
        </h2>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <div data-motion="heading">
            <SearchTrigger variant="neutral" />
          </div>
          <div class="flex gap-3">
            {personalLinks.items.map((item) => (
              <div class="rounded-2.5 backdrop-blur-xs" data-motion="heading">
                <a
                  href={item.href}
                  target="_blank"
                  class={button({ variant: "subtle", shape: "circle", size: "lg" })}
                  use:tooltip={[item.name, "bottom"]}
                >
                  <ContentIcon icon={item.icon} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section class="grid md:grid-cols-2 gap-6 py-20 mb-auto">
        {pages.items
          .filter((it) => it.showInHomepage)
          .map((it) => (
            <A
              href={it.path}
              class="flex flex-col hover:bg-neutral/5 active:bg-neutral/5 transition-colors duration-500 md:rounded-5 p-6 group focus-ring"
              data-motion="nav"
            >
              <div class="size-11 flex justify-center items-center bg-base-200/90 text-accent p-1.5 rounded-full border border-on-base/10 shadow shadow-black/3 mb-6">
                <ContentIcon icon={it.icon} />
              </div>
              <h2 class="font-heading text-2xl mb-3">{it.title}</h2>
              <p class="md:text-sm text-on-base/70 tall-lines mb-4">{it.description}</p>
              <p class="flex items-center gap-1.5 md:text-sm font-medium text-on-base/50 group-hover:text-accent group-active:text-accent transition-colors">
                {it.cta}
                <TablerArrowNarrowRight class="text-base max-md:text-lg group-hover:translate-x-1 group-active:translate-x-1 transition-transform" />
              </p>
            </A>
          ))}
      </section>
    </>
  )
}

const WipAlert = () => {
  onMount(() => {
    animate([
      [
        `[data-motion="wip"]`,
        { opacity: 1, scale: [1.2, 1], filter: ["blur(3px)", "blur(0)"] },
        { duration: 0.3, delay: 1.2, ease: "easeIn" },
      ],
    ])
  })

  return (
    <div class="flex absolute top-0 inset-x-0 group-data-scroll-lock/body:right-(--scrollbar-width) pointer-events-none">
      <div class="container relative mx-auto">
        <div class="absolute top-6 left-6 lg:top-12 lg:left-12 -rotate-1 pointer-events-auto">
          <div
            class="flex flex-col items-center gap-2 px-4 pt-2.5 pb-4 bg-warning/5 rounded-xl border border-warning/20"
            data-motion="wip"
          >
            <div class="w-full flex gap-3">
              <div class="h-px grow bg-warning/20 my-auto" />
              <TablerBarrierBlock class="text-2xl text-warning" />
              <div class="h-px grow bg-warning/20 my-auto" />
            </div>
            <p class="text-warning text-sm text-center">
              Heads up: the website is still a WIP. <br />
              I hope you enjoy it anyways!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
