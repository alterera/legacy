import { Marquee } from "@/components/magicui/marquee";
import Image from "next/image";

const reviews = [
  {
    name: "Chandan Baruah",
    body: "Collaborating with Alterera, we are also getting new, innovative ideas that we could implement from our side to improve our business.",
    img: "/assets/projects/lulu.jpg",
  },
  {
    name: "Jill",
    body: "It's been 3 years with Alterera, and they consistently give us better results. Their innovation in design, content, and lead generation sets them apart.",
    img: "/assets/projects/xplora_ai.jpg",
  },
  {
    name: "John",
    body: "Working with Koncepts Lab is smooth and productive. They did really well with our last two projects, which is why we are giving them our next project too.",
    img: "/assets/projects/xplora_ai.jpg",
  },
];

const ProjectCard = ({
    img,
    name,
  }: {
    img: string;
    name: string;
  }) => {
    return (
      <figure
        className="relative w-96 h-64 overflow-hidden rounded-xl border border-gray-200 shadow-md cursor-pointer"
      >
        {/* Image */}
        <Image
          src={img}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          height={100}
          width={100}
        />
  
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-end items-start p-5 text-white opacity-0 hover:opacity-100 transition-opacity duration-100">
          <h3 className="text-xl font-semibold">{name}</h3>
          <button className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-md text-white">
            Visit
          </button>
        </div>
      </figure>
    );
  };
  

export function Projects() {
    return (
      <section className="bg-[#E7EBF3] py-10 text-[#27293B] rounded-b-3xl">
        <div className="px-6 md:px-16 pb-6">
          <h1 className="text-4xl font-bold">Our Projects</h1>
          <p className="md:w-[50%] text-gray-600">Explore our latest projects and innovations.</p>
        </div>
  
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:40s]">
            {reviews.map((review, i) => (
              <ProjectCard key={i} {...review} />
            ))}
          </Marquee>
        </div>
      </section>
    );
  }
  
