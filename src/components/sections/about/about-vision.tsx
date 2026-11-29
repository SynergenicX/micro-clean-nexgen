import Image from "next/image";
import { visionGoal, visionParagraphs } from "@/lib/about";
import { shell } from "@/lib/content";
import { aboutImages } from "@/lib/images/about";
import { Eyebrow } from "@/components/ui/eyebrow";

export function AboutVision() {
  return (
    <section
      id="our-vision"
      aria-labelledby="vision-heading"
      className="defer-paint pb-14 sm:pb-20 lg:[--defer-h:720px]"
    >
      <div className={shell}>
        <div className="reveal text-center">
          <Eyebrow>Our vision</Eyebrow>
          <h2
            id="vision-heading"
            className="mt-6 text-[28px] leading-[1.18] font-bold tracking-[-0.01em] text-grey-1 sm:text-[38px] lg:text-[46px]"
          >
            Building the Future of Healthy Spaces
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,716px)_minmax(0,1fr)] lg:gap-6">
          <div className="reveal rounded-panel bg-linear-to-b from-[#29a312] via-[#127a0a] to-[#022b06] p-6 text-white shadow-[0_30px_60px_-34px_rgb(18_122_10/0.7)] sm:p-9">
            <div className="space-y-5 text-[16px] leading-[1.75] sm:text-[17px]">
              {visionParagraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <div className="mt-7 rounded-panel bg-[#0f2a06]/85 p-5 ring-1 ring-white/5 sm:p-6">
              <h3 className="text-[18px] font-medium sm:text-[19px]">
                Our goal is simple:
              </h3>
              <div className="mt-4 space-y-6 text-[16px] leading-[1.75] text-white/95 sm:text-[17px]">
                {visionGoal.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal relative overflow-hidden rounded-panel bg-[#eef6ef]">
            <Image
              src={aboutImages.vision}
              alt="The NexGen Robotics mark at the centre of a ring linking clean air, sustainability, connectivity, water and smart buildings"
              sizes="(max-width: 1023px) 92vw, 500px"
              className="float-slow aspect-square h-full w-full scale-[1.04] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
