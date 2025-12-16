import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const About = () => {
  const decorativeAnim = useScrollAnimation({ threshold: 0.2 });
  const indiaGateAnim = useScrollAnimation({ threshold: 0.2 });
  const silhouetteAnim = useScrollAnimation({ threshold: 0.3 });

  return (
    <div className="w-full xl:w-screen min-h-screen xl:h-screen shrink-0">
      <div
        style={{ backgroundRepeat: 'repeat', backgroundSize: 'cover' }}
        className="xl:containe_class-middle w-full px-4 md:px-8 min-h-screen xl:h-screen text-[#0b2040] flex"
      >
        <div className="w-full flex flex-col xl:flex-row">
          <div
            className="relative xl:w-[40%] w-full flex flex-col xl:justify-center xl:items-end xl:space-y-12"
            style={{ transform: 'none' }}
          >
            <div
              ref={decorativeAnim.elementRef}
              className="absolute 2xl:top-5 top-0 left-[17%] xl:w-[28rem] 2xl:w-[35rem] w-full h-[400px] xl:mt-0 z-20 transition-all duration-1000 ease-out"
              style={{
                opacity: decorativeAnim.isVisible ? 1 : 0,
                transform: decorativeAnim.isVisible ? 'translateY(0)' : 'translateY(-20%)',
              }}
            >
              <img
                alt="Decorative element"
                loading="lazy"
                width="540"
                height="500"
                decoding="async"
                className="xl:scale-90 2xl:scale-100 object-cover"
                style={{ color: 'transparent' }}
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/About/Group 9.webp"
              />
            </div>
            <div className="h-[420px] w-full"></div>
            <div
              ref={indiaGateAnim.elementRef}
              className="xl:w-full w-1/2 relative z-10 transition-all duration-1000 ease-out delay-200"
              style={{
                opacity: indiaGateAnim.isVisible ? 1 : 0,
                transform: indiaGateAnim.isVisible ? 'translateY(0)' : 'translateY(30%)',
              }}
            >
              <img
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/About/indiagate.svg"
                alt="India Gate monument"
                className="xl:w-[62%] 2xl:w-[65%]"
                loading="lazy"
              />
            </div>
          </div>
          <div
            className="relative flex flex-col xl:w-[60%] w-full justify-center items-center"
            style={{ transform: 'none' }}
          >
            <div
              ref={silhouetteAnim.elementRef}
              className="transition-opacity duration-1000 ease-out"
              style={{ opacity: silhouetteAnim.isVisible ? 1 : 0 }}
            >
              <img
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/About/Group2.svg"
                alt="Five silhouettes"
                className="xl:mt-24 2xl:mt-44 xl:scale-[0.8] 2xl:scale-100"
                loading="lazy"
              />
            </div>
            <div className="2xl:mt-16 text-center">
              <p className="2xl:mb-4 font-halant 2xl:text-fs-40 xl:text-fs-28 text-fs-16 -mt-[60px]">
                Take a closer look at the stories V bring to life.
              </p>
              <button className="bg-[#F15D2B] 2xl:px-4 2xl:py-2 xl:px-4 xl:py-2 rounded-full font-instrument text-white text-fs-16 shadow-md hover:bg-[#b7451d]">
                View Portfolio
              </button>
            </div>
            <div className="absolute 2xl:bottom-52 xl:top-1/2 xl:left-[-90px] 2xl:left-[-100px] flex space-x-2">
              <div className="flex flex-col items-center justify-end">
                <img
                  src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/About/Vectorcircle.svg"
                  alt=""
                  className="xl:w-32 2xl:w-44 scale-y-90"
                  loading="lazy"
                />
                <span className="2xl:text-fs-44 text-fs-32 font-island">Branding Experts</span>
              </div>
            </div>
            <div className="absolute xl:top-[5%] 2xl:top-[8%] 2xl:right-[45%] transform -translate-x-1/2 flex items-center space-x-2">
              <div className="flex flex-col items-center justify-center">
                <span className="2xl:text-fs-44 text-fs-32 font-island -translate-x-6">
                  Film Makers
                </span>
                <img
                  src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/About/Vector 1.svg"
                  alt=""
                  className="xl:w-32 2xl:w-44 scale-y-90"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="absolute 2xl:top-[32%] xl:top-[28%] 2xl:right-[-6%] xl:right-[-10%] flex items-center space-x-2">
              <div className="flex flex-col items-center justify-center">
                <span className="2xl:text-fs-44 text-fs-32 font-island">Art curators</span>
                <img
                  src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/About/Vector.svg"
                  alt=""
                  className="hidden xl:block -translate-x-10"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

