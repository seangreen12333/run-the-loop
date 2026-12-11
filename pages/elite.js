import Footer from '../components/Footer';
import Header from '../components/Header';

export default function EliteRacesPage() {
  return (
    <>
      <Header />

      {/* HERO IMAGE */}
      <section
        className="relative h-[50vh] bg-cover flex items-center justify-center text-white"
        style={{ backgroundImage: "url('/background.jpg')",
              backgroundPosition: "center 30%"}}
      >
        <h1 className="text-5xl font-extrabold bg-black bg-opacity-60 px-4 py-2 rounded">
          Elite Races
        </h1>
      </section>


      {/* ELITE INTRO */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-[#102A43] text-lg text-center">
        <p className="mb-4">
          Come and see the best of Adelaide&apos;s distance runners battle it out for glory on the Uni Loop!
        </p>
        <p>
          Our showcase events! Two elite races that will feature Adelaide&apos;s fastest runners. These elite fields will race
          for cash, trophies, and the prestigious title of <strong>Uni Loop Champion</strong>.
        </p>
      </section>

      {/* PRIZE MONEY */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Text - left */}
          <div className="md:w-1/2 text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#102A43] mb-6 relative inline-block">
              <span className="relative z-10 text-[#102A43]">Prize Money</span>
              <span className="absolute left-0 bottom-0 w-full h-1 bg-lime-500 z-0 rounded"></span>
            </h2>
            <p className="text-lg text-gray-800 mb-4">
              Thanks to <strong>Bridging Barriers</strong>, Run The Loop will once again offer up{' '}
              <strong>$2,000</strong> in prize money to be split between podium finishers.
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-800">
              <li>
                <strong>1st place:</strong> $500 + Free Run The Tan Entry
              </li>
              <li>
                <strong>2nd place:</strong> $350
              </li>
              <li>
                <strong>3rd place:</strong> $150
              </li>
            </ul>
          </div>

          {/* Bridging Barriers logo - right */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src="/BB LOGO DARK BLUE (3).png"
              alt="Bridging Barriers logo"
              className="max-h-40 w-auto object-contain"
            />
          </div>
        </div>
      </section>

           {/* RUNDNA 1K */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          
          {/* Image - left */}
          <div className="md:w-1/2 flex justify-center md:justify-start pr-6 lg:pl-20 order-1">
            <img
              src="/AUA_RH_DSC09947.jpeg"
              alt="Your Fastest 1K"
              className="w-[80%] md:w-[70%] lg:w-[65%] rounded-lg shadow-lg"
            />
          </div>

          {/* Text - right */}
          <div className="md:w-1/2 text-left md:text-right order-2">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#102A43] mb-6 relative inline-block md:ml-auto">
              <span className="relative z-10">Your Fastest 1K</span>
              <span className="absolute left-0 bottom-0 w-full h-1 bg-lime-500 z-0 rounded"></span>
            </h2>

            <p className="text-lg text-gray-800 mb-3">
              Returning for 2027, the first male and female elite athletes to pass the 1&nbsp;km mark in their race will each
              receive <strong>$150</strong>.
            </p>

            <p className="text-xs md:text-sm text-gray-700 leading-snug">
              If two or more athletes cannot be separated at the 1&nbsp;km mark, the 'Fastest 1K' bonus will be awarded to
              the athlete who finishes highest among the tied group at the finish line.
            </p>
          </div>
        </div>
      </section>

      {/* RUN THE TAN ENTRY - CURRENTLY HIDDEN */}
      {false && (
        <section className="bg-gray-50 py-20 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

            <div className="md:w-1/2 text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#102A43] mb-6 relative inline-block">
                <span className="relative z-10">Run The Tan Entry</span>
                <span className="absolute left-0 bottom-0 w-full h-1 bg-lime-500 z-0 rounded"></span>
              </h2>

              <p className="text-lg text-gray-800 mb-3">
                After conquering the Loop, our winners will get the chance to take on The Tan. Run The Tan have offered
                free entry to both the elite male and elite female winners to their 2026 event on{' '}
                <strong>Sunday 26th April 2026</strong>.
              </p>

              <p className="text-lg text-gray-800 mb-3">
                This is another great run around an iconic part of Melbourne. It is a charity event that this year is
                raising funds for men&apos;s mental health.
              </p>

              <p className="text-lg text-gray-800">
                For more information, head to their website{' '}
                <a
                  href="https://runthetan.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00B28A] font-semibold hover:underline"
                >
                  here
                </a>
                .
              </p>
            </div>

            <div className="md:w-1/2 flex justify-center">
              <img
                src="/RTT_2026.png"
                alt="Run The Tan 2026 logo"
                className="max-h-40 w-auto object-contain"
              />
            </div>

          </div>
        </section>
      )}

      {/* COURSE RECORD BONUS */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Record images - left */}
          <div className="md:w-1/2 order-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <img
                src="/record1.jpg"
                alt="Female course record holder"
                className="w-full rounded shadow-md object-cover"
              />
              <img
                src="/record2.jpg"
                alt="Male course record holder"
                className="w-full rounded shadow-md object-cover"
              />
            </div>
          </div>

          {/* Text - right */}
          <div className="md:w-1/2 text-left md:text-right order-2">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#102A43] mb-6 relative inline-block md:ml-auto">
              <span className="relative z-10">Course Record Bonus</span>
              <span className="absolute left-0 bottom-0 w-full h-1 bg-lime-500 z-0 rounded"></span>
            </h2>
            <p className="text-lg text-gray-800 mb-3">
              The current women&apos;s record is held by <strong>Caitlin Adams</strong> in a time of{' '}
              <strong>6:47</strong>, and the men&apos;s record is held by <strong>Matthew Clarke</strong> in a time of{' '}
              <strong>5:52</strong>.
            </p>
            <p className="text-lg text-gray-800">
              Breaking one of these records will result in an extra <strong>$150</strong> bonus for the first athlete
              who goes under the existing mark.
            </p>
          </div>
        </div>
      </section>

      {/* Closing line */}
      <section className="max-w-6xl mx-auto px-4 pb-10 pt-6 text-center text-[#102A43]">
        <p className="text-lg mt-4">Think you&apos;ve got what it takes? Time to conquer the Loop.</p>
      </section>

{/* ELITE RACE PARTNERS */}
<section className="max-w-5xl mx-auto px-6 pb-12 pt-4">
  <div className="grid grid-cols-3 items-center justify-items-center gap-6 sm:gap-12">

    <img
      src="/sponsor1.png"
      alt="Athletics SA"
      className="h-16 w-full max-w-[200px] object-contain sm:h-24"
    />

    <img
      src="/BB LOGO DARK BLUE (3).png"
      alt="Bridging Barriers"
      className="h-16 w-full max-w-[200px] object-contain sm:h-24"
    />

    <img
      src="/RTT_2026.png"
      alt="Run The Tan"
      className="h-16 w-full max-w-[200px] object-contain sm:h-24"
    />

  </div>
</section>
      <Footer />
    </>
  );
}
