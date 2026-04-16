import StartNow from "../UI/Buttons/StartNow";
import HeroImage from "../../assets/Images/HowToStatImage.png";
import useLanguage from "../../hooks/useLanguage";

const HowToStart = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full flex justify-center py-4 sm:py-8">
      {/* Container Changes for Mobile:
        1. w-full px-4: Ensures it doesn't touch screen edges.
        2. max-w-7xl: Keeps it contained on huge screens.
      */}
      <div className="w-full max-w-7xl px-4">
        {/* Card Background Changes:
          1. flex-col-reverse: On mobile, Image goes TOP, Text goes BOTTOM.
          2. p-6: Comfortable padding for mobile fingers.
          3. gap-6: Adds space between image and text so they aren't cramped.
        */}
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center bg-[var(--primary-color)] rounded-[20px] p-6 sm:p-8 lg:p-12 gap-6 lg:gap-12 mx-auto shadow-md relative overflow-hidden">
          {/* Text Content Section:
            1. text-center: On mobile, center text looks best.
            2. items-center: Aligns the button in the middle on mobile.
          */}
          <div className="w-full lg:w-[45%] flex flex-col items-center lg:items-end text-center lg:text-right z-10 animate-fade-in-up lg:animate-fade-in-left">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 text-[var(--text-light)] leading-snug animate-slide-down">
              {t("HowToStart.howToStartMyProject")}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg mb-6 text-[var(--text-light)] opacity-95 leading-relaxed max-w-md lg:max-w-none mx-auto animate-slide-up animation-delay-300">
              {t("HowToStart.guideDescription")}
            </p>

            <div className="animate-bounce-in animation-delay-600">
              <StartNow
                className="hover:scale-105 active:scale-95 transition-transform duration-300 shadow-lg"
                Text={t("HowToStart.startNow")}
              />
            </div>
          </div>

          {/* Image Container:
            1. w-full: Takes full width of the card on mobile.
            2. h-[200px]: Sets a specific height for mobile so it doesn't take up the whole screen.
            3. object-contain: Ensures the image doesn't get cut off.
          */}
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-end animate-fade-in-up lg:animate-fade-in-right relative z-10">
            <img
              src={HeroImage}
              alt="Start Project Guide"
              className="w-auto h-[200px] sm:h-[250px] lg:h-auto max-w-full object-contain drop-shadow-lg transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          50% {
            transform: scale(1.02);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-fade-in-left {
          animation: fadeInLeft 0.8s ease-out forwards;
        }
        .animate-fade-in-right {
          animation: fadeInRight 0.8s ease-out forwards;
        }
        .animate-slide-down {
          animation: slideDown 0.8s ease-out forwards;
        }
        .animate-slide-up {
          animation: fadeInUp 0.8s ease-out forwards;
        } /* Reused fadeInUp for cleaner code */
        .animate-bounce-in {
          animation: bounceIn 0.8s ease-out forwards;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }
        .animation-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
        }

        /* Mobile Animation Override: Reset horizontal animations to vertical on mobile to prevent scrolling issues */
        @media (max-width: 1024px) {
          .animate-fade-in-left,
          .animate-fade-in-right {
            animation: fadeInUp 0.8s ease-out forwards;
          }
        }
      `}</style>
    </div>
  );
};

export default HowToStart;
