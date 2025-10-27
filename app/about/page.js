export default function About() {
  return (
    <div>
      <div className="bg-white flex  justify-center  h-[2vh] items-center  py-[50px]">
        <h3 className="text-purple-500 border-2 w-[10px] rounded-2xl px-[5px] bg-white w-[200px] justify-center  flex items-center">
          About
        </h3>
      </div>
      <div className="flex flex-row justify-center align-start w-[100vw] h-[100vh] bg-white">
        <div className="w-[50vw]  flex items-center justify-center">
          <img
            src="https://portfolio-rust-eight-16.vercel.app/aboutme.jpg"
            alt="aboutpfp"
            className="w-[150px], h-[550px] flex align-end justify-end"
          ></img>
        </div>
        <div className="w-[50vw] text-purple-500  items-center justify-center flex flex-col gap-[20px] h-[100vh]">
          <h1 className="text-3xl">Curious about me? Here you have it:</h1>
          <p className="w-[490px]">
            I'm a passionate, self-proclaimed designer who specializes in full
            stack development (React.js & Node.js). I am very enthusiastic about
            bringing the technical and visual aspects of digital products to
            life. User experience, pixel perfect design, and writing clear,
            readable, highly performant code matters to me.{" "}
            <p>
              I began my journey as a web developer in 2015, and since then,
              I've continued to grow and evolve as a developer, taking on new
              challenges and learning the latest technologies along the way.
              Now, in my early thirties, 7 years after starting my web
              development journey, I'm building cutting-edge web applications
              using modern technologies such as Next.js, TypeScript, Nestjs,
              Tailwindcss, Supabase and much more.
            </p>{" "}
            I am very much a progressive thinker and enjoy working on products
            end to end, from ideation all the way to development. When I'm not
            in full-on developer mode, you can find me hovering around on
            twitter or on indie hacker, witnessing the journey of early startups
            or enjoying some free time. You can follow me on Twitter where I
            share tech-related bites and build in public, or you can follow me
            on GitHub. Finally, some quick bits about me. B.E. in Computer
            Engineering Full time freelancer Avid learner Aspiring indie hacker
            One last thing, I'm available for freelance work, so feel free to
            reach out and say hello! I promise I don't bite 😉
          </p>
        </div>
      </div>
    </div>
  );
}
