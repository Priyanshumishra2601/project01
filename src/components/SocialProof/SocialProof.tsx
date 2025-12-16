import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const SocialProof = () => {
  const sunsetAnim = useScrollAnimation({ threshold: 0.3 });

  return (
    <div className="w-full xl:w-screen min-h-screen xl:h-screen shrink-0">
      <div
        style={{ backgroundRepeat: 'repeat', backgroundSize: 'cover' }}
        className="min-h-screen xl:h-screen w-full flex flex-col xl:flex-row px-5 xl:px-20 py-12 xl:py-0 containe_class-middle overflow-hidden"
      >
        <div className="flex flex-col items-center self-center mt-28 2xl:gap-10 w-1/2">
          <h2 className="font-halant leading-tight text-fs-40 text-charcol">
            A montage of familiar faces and names.
          </h2>
          <div className="flex items-end self-end" style={{ transform: 'translateX(50%)' }}>
            <p className="font-instrument text-fs-20 2xl:text-fs-24 pr-14 2xl:pr-24 text-charcol max-w-lg 2xl:max-w-2xl text-center">
              Some stories come from the biggest names. Others begin with bold, rising voices.
              We've been fortunate to walk alongside both - listening, creating, and building
              stories that matter
            </p>
          </div>
          <div className="relative flex items-center justify-center py-10 xl:scale-90 2xl:scale-100">
            <div className="relative z-10 w-[250px] 2xl:w-[300px]" style={{ marginLeft: '-1rem' }}>
              <img
                alt="85+ Projects"
                loading="lazy"
                width="300"
                height="233"
                decoding="async"
                style={{ color: 'transparent' }}
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/SocialProof/stat1.png"
              />
            </div>
            <div className="relative z-20 w-[250px] 2xl:w-[300px]" style={{ marginLeft: '-1rem' }}>
              <img
                alt="50+ Happy Clients"
                loading="lazy"
                width="300"
                height="233"
                decoding="async"
                style={{ color: 'transparent' }}
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/SocialProof/stat2.png"
              />
            </div>
            <div className="relative z-30 w-[250px] 2xl:w-[300px]" style={{ marginLeft: '-1rem' }}>
              <img
                alt="10+ Experts Team"
                loading="lazy"
                width="300"
                height="233"
                decoding="async"
                style={{ color: 'transparent' }}
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/SocialProof/stat3.png"
              />
            </div>
          </div>
        </div>
        <div className="relative flex flex-col items-center justify-start w-1/2 xl:pl-20 2xl:pl-0 h-full">
          <h1
            className="font-island xl:text-fs-40 2xl:text-fs-56 leading-tight text-secondary text-center xl:mt-16 2xl:mt-28"
            style={{ transform: 'translateX(50%)' }}
          >
            Every project is more than just a brief -
            <br className="hidden 2xl:flex" />
            it's a new chapter waiting to be written. <br className="hidden 2xl:flex" />
            Together, We've crafted tales that inspire, <br className="hidden 2xl:flex" />
            connect, and endure.
          </h1>
          <div className="absolute bottom-0 right-0 2xl:pr-28 flex items-center justify-center">
            <div className="relative">
              <div
                ref={sunsetAnim.elementRef}
                className="relative z-10 transition-transform duration-1000 ease-out"
                style={{
                  transform: sunsetAnim.isVisible ? 'translateY(0)' : 'translateY(100%)',
                }}
              >
                <img
                  alt="Sunset Cloud"
                  loading="lazy"
                  width="597"
                  height="362"
                  decoding="async"
                  className="object-contain w-[397px] 2xl:w-[497px]"
                  style={{ color: 'transparent' }}
                  src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/SocialProof/sunset.png"
                />
              </div>
              <div className="absolute z-1 rounded-full xl:size-[600px] 2xl:size-[700px] -bottom-80 -right-24 2xl:-right-28">
                <img
                  alt="Client Brands"
                  loading="lazy"
                  width="700"
                  height="240"
                  decoding="async"
                  className="absolute w-[800px] bottom-[10px] animate-spin-reverse overflow-hidden"
                  style={{ color: 'transparent' }}
                  src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/SocialProof/ClientBrands.png"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProof;

