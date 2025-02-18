import { cn } from "@/lib/utils";
import { Marquee } from "@/components/magicui/marquee";
import Image from "next/image";

const reviews = [
    {
      name: "Chandan Baruah",
      username: "CEO & Founder",
      body: "Collaborating with Alterera, we are also getting new, innovative ideas that we could implement from our side to improve our business.",
      img: "/assets/projects/xplora_ai.jpg",
    },
    {
      name: "Jill",
      username: "@jill",
      body: "It's been 3 years with Alterera, and they consistently give us better results. Their innovation in design, content, and lead generation sets them apart.",
      img: "/assets/projects/xplora_ai.jpg",
    },
    {
      name: "John",
      username: "@john",
      body: "Working with Koncepts Lab is smooth and productive. They did really well with our last two projects, which is why we are giving them our next project too.",
      img: "/assets/projects/xplora_ai.jpg",
    },
  ];

//   const firstRow = reviews.slice(0, reviews.length / 2);
// const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
    img,
    name,
    username,
    body,
  }: {
    img: string;
    name: string;
    username: string;
    body: string;
  }) => {
    return (
      <figure
        className={cn(
          "relative flex flex-col justify-between h-full w-96 cursor-pointer overflow-hidden rounded-xl border p-4",
          // light styles
          "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
          // dark styles
          "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
        )}
      >
        <div className="flex flex-row items-center gap-2">
          <Image className="rounded-md" width="70" height="70" alt="" src={img} />
          <div className="flex flex-col">
            <figcaption className="text-lg font-medium dark:text-white">
              {name}
            </figcaption>
            <p className="text-sm font-normal dark:text-white/40">{username}</p>
          </div>
        </div>
        <blockquote className="mt-2 text-base">{body}</blockquote>
      </figure>
    );
  };
   
  export function Testimonials() {
    return (
        <section className="bg-white">
            <div className="px-6 md:px-16 py-10">
                <h1 className="text-4xl font-bold pb-2">Testimonials</h1>
                <p className="md:w-[50%]">Discover how Konceptslab has helped others achieve their goals. See real stories about how Konceptslab overcame challenges</p>
            </div>

      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden ">
        <Marquee pauseOnHover className="[--duration:20s]">
          {reviews.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
        </Marquee>
       
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
      </div>
            </section>
    );
  }