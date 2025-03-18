import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    title: "How do HL7 Integration Services Improve your Healthcare Management?",
    description: "Artificial Intelligence (AI) and Machine Learning (ML) are evolving rapidly, reshaping industries across the board. Artificial Intelligence (AI) and Machine.",
    image: "/assets/blogs/blog-1.jpg",
  },
  {
    title: "Cybersecurity Trends",
    description: "Uncovering the most pressing cybersecurity challenges and solutions in the digital age.",
    image: "/assets/blogs/blog-1.jpg",
  },
  {
    title: "Cloud Computing Revolution",
    description: "How cloud technologies are transforming businesses and driving innovation across industries.",
    image: "/assets/blogs/blog-1.jpg",
  },
  {
    title: "The Rise of 5G",
    description: "Understanding the potential of 5G networks and their impact on connectivity and IoT.",
    image: "/assets/blogs/blog-1.jpg",
  },
  {
    title: "Blockchain Beyond Crypto",
    description: "Exploring innovative applications of blockchain technology beyond cryptocurrencies.",
    image: "/assets/blogs/blog-1.jpg",
  },
];

const Trending = () => {
  return (
    <section className="hidden px-4 md:px-16 pt-10 bg-[#E7EBF3] pb-16">
      <div className="pb-10">
        <h1 className="text-4xl font-bold pb-2">Trending Now</h1>
        <p className="md:w-[50%]">
          Welcome to our blog! Here, we explore the latest trends and
          innovations in technology, offering expert insights and practical
          tips.
        </p>
      </div>

<div className="px-5">
      <Carousel className="w-full">
        <CarouselContent className="-ml-2 md:-ml-4">
          {blogPosts.map((post, index) => (
            <CarouselItem key={index} className="pl-2 md:pl-4 sm:basis-4/5 md:basis-1/2 lg:basis-1/3">
              <Card className="h-full bg-[#E7EBF3]">
                <CardContent className="flex flex-col p-4 h-full">
                  <div className="relative w-full h-48 mb-4">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      style={{ objectFit: "fill" }}
                      className="rounded-lg"
                    />
                  </div>
                  <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
<p className="text-sm text-gray-600 mb-4 flex-grow">{post.description}</p>

                  <Button className="w-full">Read More</Button>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="" />
        <CarouselNext className="" />
      </Carousel>
      </div>
    </section>
  );
};

export default Trending;
