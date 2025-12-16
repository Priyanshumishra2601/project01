import { useState } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const Highlights = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(1);
  const camAnim = useScrollAnimation({ threshold: 0.3 });
  
  const videos = [
    'https://www.youtube.com/embed/zRojK81iEt4?enablejsapi=1',
    'https://www.youtube.com/embed/j20koh6IzEk?enablejsapi=1',
    'https://www.youtube.com/embed/hFk6zEVK2W8?enablejsapi=1',
  ];

  const handlePrevious = () => {
    setCurrentVideoIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentVideoIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full xl:w-screen min-h-screen xl:h-screen shrink-0">
      <div
        style={{ backgroundRepeat: 'repeat', backgroundSize: 'cover' }}
        className="relative min-h-screen xl:h-screen w-full flex flex-col xl:flex-row xl:items-center 2xl:items-start justify-center px-5 xl:px-20 py-12 xl:py-0 containe_class-middle overflow-hidden"
      >
        <div
          ref={camAnim.elementRef}
          className="absolute top-48 left-16 2xl:top-56 2xl:left-36 z-0 pointer-events-none transition-all duration-1000 ease-out"
          style={{
            opacity: camAnim.isVisible ? 1 : 0,
            transform: camAnim.isVisible ? 'translateY(0)' : 'translateY(130%)',
          }}
        >
          <img
            alt="Cam"
            loading="lazy"
            width="180"
            height="480"
            decoding="async"
            className="xl:w-[120px] 2xl:w-[200px]"
            style={{ color: 'transparent' }}
            src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Highlights/Cam.png"
          />
        </div>
        <img
          alt="MandalaBG1"
          loading="lazy"
          width="1080"
          height="1080"
          decoding="async"
          className="absolute w-[300px] 2xl:w-[400px] bottom-0 right-0 z-0 pointer-events-none"
          style={{ color: 'transparent' }}
          src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Highlights/MandalaBG1.png"
        />
        <div className="flex flex-col items-center justify-center gap-4 mt-5 2xl:mt-24 z-10">
          <h2
            className="font-halant text-charcol xl:text-fs-32 2xl:text-fs-40"
            style={{ transform: 'none' }}
          >
            The Highlight Reel
          </h2>
          <p className="font-instrument text-charcol text-fs-24" style={{ transform: 'none' }}>
            Watch the magic we've captured.
          </p>
          <div
            className="w-[650px] h-[400px] 2xl:w-[860px] 2xl:h-[529px] bg-no-repeat xl:scale-[0.8] 2xl:scale-100 2xl:mt-10 flex flex-row items-center justify-between px-5 gap-4 relative"
            style={{
              backgroundImage: 'url(https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Highlights/VideoFrame.svg)',
              backgroundSize: 'contain',
              transform: 'translateX(50%)',
            }}
          >
            <div
              className="bg-white w-[70px] h-[250px] 2xl:w-[95px] 2xl:h-[350px] rounded-md flex items-center justify-center cursor-pointer z-10"
              onClick={handlePrevious}
            >
              <img
                alt="left"
                loading="lazy"
                width="40"
                height="130"
                decoding="async"
                style={{ color: 'transparent' }}
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Highlights/Arrow.svg"
              />
            </div>
            <div className="overflow-hidden w-[433px] h-[250px] 2xl:w-[606px] 2xl:h-[350px] relative">
              <div
                className="flex w-full h-full transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentVideoIndex * 100}%)` }}
              >
                {videos.map((videoUrl, index) => (
                  <div
                    key={index}
                    className="w-full h-full flex-shrink-0"
                    style={{ width: '100%', paddingRight: '0.5rem', paddingLeft: '0.5rem' }}
                  >
                    <iframe
                      src={videoUrl}
                      className="rounded-md w-full h-full"
                      allowFullScreen
                      loading="lazy"
                      title={`Video ${index + 1}`}
                    ></iframe>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="bg-white w-[70px] h-[250px] 2xl:w-[95px] 2xl:h-[350px] rounded-md flex items-center justify-center cursor-pointer z-10"
              onClick={handleNext}
            >
              <img
                alt="right"
                loading="lazy"
                width="40"
                height="130"
                decoding="async"
                className="rotate-180"
                style={{ color: 'transparent' }}
                src="https://d1rfnlu736lxx1.cloudfront.net/vernan-films/Highlights/Arrow.svg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Highlights;

