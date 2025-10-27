export default function Home() {
  return (
    <div className="flex flex-col bg-white w-[100vw] h-[100vh] sm:flex-col-reverse md:">
      <div className="w-[50vw] h-[100%] flex items-start justify-center gap-[20px] text-purple-500 flex-col px-[100px] sm:w-[100vw] sm:justify-center">
        <h1 className="text-purple-500">Hi, I'm Sagar</h1>
        <p>
          I'm a full stack developer (React.js & Node.js) with a focus on
          creating (and occasionally designing) exceptional digital experiences
          that are fast, accessible, visually appealing, and responsive. Even
          though I have been creating web applications for over 7 years, I still
          love it as if it was something new.
        </p>
        <p className="text-purple-500 flex flex-row">
          <img
            className="w-[20px] justify-center items-center flex"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTactHqJSMEf8XresguZxI96B8z-Iom2bQo0jgw-vV6UIgOTwD"
            alt="e"
          />
          Ahmedabad, India
        </p>
        <p className="text-purple-500 flex flex-row">
          <img
            className="w-[20px]"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAMAAABHPGVmAAAAM1BMVEX///8A4QAA5AGF854A6k/z/fSh9rOC85yM9KQA61YA5RCZ9a1r8o1385Ty/fMA5Rim97f++GgNAAAAiUlEQVRoge3VWQrDMAxF0ejZzthp/6stTaCt9f9CKfds4CKE7GEAAAAAAAD4ca1UhWppxsamOGi0NS7xcTU1tvjmmeWmLiLLXkr0Jkekpkh1RJQickQic0TyJHdH5JSdTClSHJF2xp2ki39YGv3bZTnF3fh+hV1zvLR5WbUus/M/AQAAAAAAf+8JQUMCCGORpHcAAAAASUVORK5CYII="
            alt="w"
          />
          Available for new projects
        </p>
      </div>
      <div className="flex justify-center items-center items-center w-[50vw] h-[100vh]">
        <img
          src="https://portfolio-rust-eight-16.vercel.app/profile.jpg"
          alt="pfp"
          className="w-[550px], h-[550px] "
        ></img>
      </div>
    </div>
  );
}
