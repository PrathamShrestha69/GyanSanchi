import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FaRegStickyNote, FaVideo, FaBell, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router";

const Features = () => {
  const navigate = useNavigate();
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from("#title,#parag",{
      opacity:0, yPercent: 200,
      duration: 2,
      ease: "expo.out",
      stagger:0.02,
      scrollTrigger:{
        trigger:"#title",
        start: "top 80%",
        end:   "top 60%",
        toggleActions: "play none none none",
        markers:true,
        scrub: 1.5,
      }
    })
  })

  return (
    <section id="features" className="py-16 px-4">
      <div className="text-center mb-8">
        <h2 id="title" className="text-4xl font-extrabold mb-2">
          Our <span className="gradient-text">Features</span>
        </h2>
        <p id="parag" className="text-gray-400 max-w-xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur
          similique sapiente possimus saepe nisi consequuntur odio nemo hic
          maxime exercitationem error fugiat quibusdam enim, excepturi dolores
          ipsam! Obcaecati, a. Rerum!
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
        {/* Notes Card */}
        <div className="flex flex-col items-center bg-green-700 rounded-xl shadow-lg p-8 min-h-[320px]">
          <FaRegStickyNote className="text-4xl text-white mb-2" />
          <h3 className="font-bold text-2xl mb-3 text-white">Notes and PDF</h3>
          <p className="text-gray-400 text-center text-xl mt-2 leading-relaxed">
            Create, organize, and share your study notes easily.
          </p>
          <div className="flex flex-col items-center gap-3 mt-6 w-full">
            <button
              className="flex items-center justify-center gap-2 bg-white text-green-700 px-6 py-3 rounded-lg shadow text-lg font-semibold w-full transition-transform duration-200 hover:scale-105 focus:scale-105"
              onClick={() => navigate("/notes")}
            >
              Notes <FaArrowRight className="text-xl" />
            </button>
          </div>
        </div>
        {/* Video Card */}
        <div className="flex flex-col items-center bg-green-700 rounded-xl shadow-lg p-8 min-h-[320px]">
          <FaVideo className="text-4xl text-white mb-2" />
          <h3 className="font-bold text-2xl mb-3 text-white">Live Classes</h3>
          <p className="text-gray-400 text-center text-xl mt-2 leading-relaxed">
            Access course videos and recorded lectures anytime.
          </p>
          <div className="flex flex-col items-center gap-3 mt-6 w-full">
            <button
              className="flex items-center justify-center gap-2 bg-white text-green-700 px-6 py-3 rounded-lg shadow text-lg font-semibold w-full transition-transform duration-200 hover:scale-105 focus:scale-105"
              onClick={() => navigate("/video")}
            >
              Live Classes <FaArrowRight className="text-xl" />
            </button>
          </div>
        </div>
        {/* Notification Card */}
        <div className="flex flex-col items-center bg-green-700 rounded-xl shadow-lg p-8 min-h-[320px]">
          <FaBell className="text-4xl text-white mb-2" />
          <h3 className="font-bold text-2xl mb-3 text-white text-center justify-center">
            Notification and reminders
          </h3>
          <p className="text-gray-400 text-center text-xl mt-2 leading-relaxed">
            Get reminders for deadlines, new content, and events.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
