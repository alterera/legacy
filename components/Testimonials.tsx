import Image from "next/image";

const reviews = [
  {
    name: "Chandan Baruah",
    username: "CEO & Founder",
    body: "Collaborating with Alterera Networks, we are also getting new, innovative ideas that we could implement from our side to improve our business. Highly recommended.",
    img: "/assets/projects/xplora_ai.jpg",
  },
  {
    name: "Jill Hutson",
    username: "Vice Chancelor",
    body: "It's been 3 years with Alterera, and they consistently give us better results. Their innovation in design, content, and lead generation sets them apart.",
    img: "/assets/projects/xplora_ai.jpg",
  },
  {
    name: "Amrit Mishra",
    username: "Manager",
    body: "Working with Alterera is smooth and productive. They did really well with our last two projects, which is why we are giving them our next project too.",
    img: "/assets/projects/xplora_ai.jpg",
  },
];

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
    <figure className="relative flex flex-col justify-between h-full md:w-full cursor-pointer overflow-hidden rounded-xl border p-4 border-gray-950/[.1] bg-white">
      <div className="flex flex-row items-center gap-3">
        <Image className="rounded-md" width="70" height="70" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-lg font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-sm font-normal dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-lg">{body}</blockquote>
    </figure>
  );
};

export function Testimonials() {
  return (
    <section className="bg-white px-6 md:px-28 py-10">
      <div>
        <h1 className="text-4xl font-bold pb-2">Testimonials</h1>
        <p className="md:w-[50%]">
          Discover how Alterera has helped others achieve their goals. See
          real stories about how Konceptslab overcame challenges
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-5 my-8">
        {/* <Marquee pauseOnHover className="[--duration:30s]"> */}
        {reviews.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
        {/* </Marquee> */}
      </div>
    </section>
  );
}
