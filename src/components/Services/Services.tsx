import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const Services = () => {
  const bottomAnim = useScrollAnimation({ threshold: 0.5 });

  return (
    <div className="w-full xl:w-screen min-h-screen xl:h-screen shrink-0">
      <div
        style={{ backgroundRepeat: 'repeat', backgroundSize: 'cover' }}
        className="min-h-screen xl:h-screen w-full containe_class-middle flex flex-col overflow-hidden relative py-12 xl:py-0 xl:justify-center 2xl:justify-evenly"
      >
        <div className="parent flex flex-col w-full 2xl:mt-[3%]">
          <div className="w-full flex flex-col xl:justify-center 2xl:justify-start items-center 2xl:h-34 lg:h-32 xl:h-36">
            <p
              className="2xl:text-fs-40 xl:text-fs-28 text-charcol font-halant 2xl:-mt-[40px]"
              style={{ opacity: 1, transform: 'none' }}
            >
              The storyboard reveals the breadth of our craft.
            </p>
            <div>
              <img
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Services/Vector 5.png"
                alt=""
                className="scale-x-[0.8] scale-y-[0.9] 2xl:scale-y-100 2xl:scale-x-90"
                loading="lazy"
              />
            </div>
          </div>
          <div className="w-full 2xl:translate-y-[-40px] xl:h-[30rem] 2xl:h-[35rem] flex flex-row justify-center xl:items-start 2xl:items-center">
            <div className="flex w-full justify-center" style={{ opacity: 1 }}>
              <div
                className="w-[26%] h-[80%] flex justify-start items-center cursor-pointer"
                style={{ zIndex: 10, transform: 'translateX(-19.3333%)', opacity: 1 }}
              >
                <div className="relative flex xl:scale-90 2xl:scale-100 justify-start">
                  <img
                    src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Services/Frame 31.webp"
                    alt=""
                    className="3xl:h-[33rem] 2xl:h-[30rem] xl:h-[30%] z-5"
                    loading="lazy"
                    style={{ transform: 'rotate(6deg)' }}
                  />
                  <img
                    src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Services/image 8.png"
                    alt=""
                    className="xl:scale-90 2xl:scale-100 z-30 absolute top-0 left-0 2xl:translate-y-[-20px]"
                    loading="lazy"
                    style={{ opacity: 1 }}
                  />
                </div>
              </div>
              <div
                className="w-[26%] h-[80%] flex justify-center items-center cursor-pointer"
                style={{ zIndex: 12, transform: 'translateX(-41%) scale(1.02)', opacity: 1 }}
              >
                <div className="relative flex xl:scale-90 2xl:scale-100 justify-center">
                  <img
                    src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Services/Frame 32.webp"
                    alt=""
                    className="3xl:h-[33rem] 2xl:h-[30rem] xl:h-[30%] z-5"
                    loading="lazy"
                    style={{ transform: 'none' }}
                  />
                  <img
                    src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Services/image 8.png"
                    alt=""
                    className="xl:scale-90 2xl:scale-100 z-30 absolute top-0 left-0 2xl:translate-y-[-20px] 2xl:translate-x-[100px] xl:translate-x-[50px] xl:translate-y-[-30px]"
                    loading="lazy"
                    style={{ opacity: 1 }}
                  />
                </div>
              </div>
              <div
                className="w-[26%] h-[80%] flex justify-end items-center cursor-pointer"
                style={{ zIndex: 30, transform: 'translateX(-53.6667%)', opacity: 1 }}
              >
                <div className="relative flex xl:scale-90 2xl:scale-100 justify-end">
                  <img
                    src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Services/Frame 32 (1).webp"
                    alt=""
                    className="3xl:h-[33rem] 2xl:h-[30rem] xl:h-[30%] z-5"
                    loading="lazy"
                    style={{ transform: 'rotate(-6deg)' }}
                  />
                  <img
                    src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Services/image 7.png"
                    alt=""
                    className="xl:scale-90 2xl:scale-100 z-30 absolute top-0 left-0 2xl:translate-y-[-20px] 2xl:translate-x-[180px] xl:translate-x-[130px] xl:translate-y-[-30px]"
                    loading="lazy"
                    style={{ opacity: 1 }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex">
            <div
              ref={bottomAnim.elementRef}
              className="absolute bottom-0 left-0 w-full h-[70px] 2xl:h-[113px] bg-repeat-x bg-bottom bg-contain transition-transform duration-1000 ease-out"
              style={{
                backgroundImage: "url('https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Services/Bottom.png')",
                transform: bottomAnim.isVisible ? 'translateY(0)' : 'translateY(100%)',
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;

