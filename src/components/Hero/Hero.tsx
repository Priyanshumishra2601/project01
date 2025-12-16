const Hero = () => {
  return (
    <div className="w-full xl:w-screen xl:h-screen shrink-0">
      <div
        style={{ backgroundRepeat: 'repeat', backgroundSize: 'cover' }}
        className="relative min-h-screen xl:h-full w-full flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-56 px-5 xl:px-20 py-16 xl:py-0 containe_class overflow-hidden"
      >
        <div
          className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] xl:w-[565px] xl:h-[565px] flex items-center justify-center shrink-0"
          style={{ transform: 'none' }}
        >
          <div className="absolute inset-0 animate-spin-reverse">
            <img
              alt="Hero image"
              fetchPriority="high"
              decoding="sync"
              style={{
                position: 'absolute',
                height: '100%',
                width: '100%',
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: 'contain',
                color: 'transparent',
              }}
              sizes="100vw"
              src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Hero.png"
            />
          </div>
          <div
            className="absolute w-[120px] md:w-[180px] xl:w-[200px] 2xl:w-[388px] -translate-x-1/2 -translate-y-1/2 z-10"
            style={{ transform: 'none' }}
          >
            <img
              alt="Logo"
              fetchPriority="high"
              width="388"
              height="150"
              decoding="async"
              style={{ color: 'transparent' }}
              src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Logo.svg"
            />
          </div>
        </div>
        <div className="max-w-xl 2xl:max-w-2xl flex flex-col gap-8 xl:gap-16 text-center">
          <h1
            className="font-island text-fs-40 md:text-fs-56 xl:text-fs-64 2xl:text-fs-80 leading-tight text-secondary"
            style={{ transform: 'none' }}
          >
            Varnan is where stories find <br />
            their voice and form
          </h1>
          <p className="text-fs-24 md:text-fs-32 xl:text-fs-40 text-primary font-halant">
            Films . Brands . Art
          </p>
          <p
            className="font-instrument text-fs-14 md:text-fs-16 2xl:text-fs-18 text-charcol px-4 xl:px-0 2xl:px-24 leading-tight"
            style={{ transform: 'none' }}
          >
            Since 2009, we've been telling stories - stories of people, their journeys, and
            the places that shape them. Some begin in polished boardrooms, others in humble
            village squares. But every story starts the same way - by listening with
            intention. We believe it takes trust, patience, and an eye for the unseen to
            capture what truly matters.<br />
            V don't just tell stories - V honor them.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;

