import Image from 'next/image'
import {
  PortableText,
  PortableTextComponents,
} from "@portabletext/react";
import { PortableTextBlock } from '@portabletext/types'

interface PolicyPageProps {
  content: PortableTextBlock[]
}

const components: PortableTextComponents = {
  list: {
    bullet: ({ children }) => (
      <ul className="list-none space-y-2 pl-5">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-5 space-y-2">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-2">
        <Image
          src={"/assets/icons/tick.svg"}
          alt="tick-green"
          height={18}
          width={18}
          className="pt-1 flex-shrink-0"
        />
        <span className="leading-relaxed">{children}</span>
      </li>
    ),
    number: ({ children }) => (
      <li className="pl-2 leading-relaxed">{children}</li>
    ),
  },
  block: {
    normal: ({ children }) => {
      return <p className="mb-6 leading-relaxed">{children}</p>;
    },
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold mb-4">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl font-semibold mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl font-medium mb-4">{children}</h3>
    ),
    h4: ({ children }) => (
      <h3 className="text-xl font-medium my-4">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-gray-300 pl-4 italic mb-6">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium">{children}</strong>
    ),
  },
};

const PolicyPage = ({ content }: PolicyPageProps) => {
  return (
    <div className="md:px-28 px-6 py-10 md:py-20 bg-white rounded-t-[2rem]">
      <div className="prose prose-lg max-w-none">
        <PortableText value={content} components={components}/>
      </div>
    </div>
  )
}

export default PolicyPage 