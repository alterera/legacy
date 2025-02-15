import React from "react";

const Quote = () => {
  return (
    <>
      <div className="relative">
        <div className="absolute inset-0">
          <div className="relative h-full w-full [&>div]:absolute [&>div]:inset-0 [&>div]:bg-[radial-gradient(circle_at_center,#8FFFB0,transparent)]">
            <div></div>
          </div>
        </div>

        <div className="relative  flex flex-col items-center justify-center px-4 py-10">
          <div className="max-w-7xl text-center">
            <h1 className="mb-8 text-4xl font-bold tracking-tight sm:text-6xl lg:text-6xl text-slate-900">
            <span className="text-sky-900">&ldquo; Technology</span> is best when it brings people together.&rdquo;
            </h1>
            <p className="flex flex-wrap justify-center gap-4 font-normal text-2xl">
            -Matt Mullenweg 
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Quote;
