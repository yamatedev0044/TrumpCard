
import './App.css';
import { useState } from "react";
import { motion } from "framer-motion";
import Select from "react-select";

function App() {


  const [activeTab, setActiveTab] = useState("individuals");

  const [clickRegion,setClickRegion] = useState(false);

  const [name, setName] = useState("");
  const [region, setRegion] = useState(null);
  const [card, setCard] = useState("GoldCard");
  const [interest, setInterest] = useState("Myself");
  const [email, setEmail] = useState("");
  const [otherPurpose, setOtherPurpose] = useState("");

  const regionOptions = [
    { value: "Europe", label: "Europe" },
    { value: "Asia", label: "Asia (Including Middle East)" },
    { value: "North America", label: "North America" },
    { value: "Oceania", label: "Oceania" },
    { value: "Central America", label: "Central America" },
    { value: "South America", label: "South America" },
    { value: "Caribbean", label: "Caribbean" },
    { value: "Africa", label: "Africa" },
  ];

  const cardOptions = [
    { value: "GoldCard", label: "Trump Gold Card" },
    { value: "PlatinumCard", label: "Trump Platinum Card (Waitlist)" },
    { value: "CorporateGoldCard", label: "Trump Corporate Gold Card" },
  ];

  const interestOptions = card === "CorporateGoldCard"
    ? [
        { value: "1-4 People", label: "1-4 People" },
        { value: "5-9 People", label: "5-9 People" },
        { value: "10+ People", label: "10+ People" },
      ]
    : [
        { value: "Myself", label: "Myself" },
        { value: "My Family", label: "My Family" },
        { value: "My Spouse", label: "My Spouse" },
        { value: "Other", label: "Other" },
      ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, region, card, interest, email, otherPurpose });
  };
  const faqs = [
    {
      q: "What is the Trump Gold Card?",
      a: "The Trump Gold Card is a visa based upon an individual’s ability to provide a substantial benefit to the United States. To apply, an applicant must pay a nonrefundable processing fee. Once an applicant’s processing fee is received, the process for visa adjudication will take place, assuming applicants submit additional documents in a timely manner. If approved, an individual must make a gift of $1 million, which has been determined to provide sufficient evidence that the individual will substantially benefit the United States.",
    },
    {
      q: "What is the Trump Corporate Gold Card?",
      a: "The Trump Corporate Gold Card is issued to a corporate sponsor for one or more of the sponsor’s employees. To apply, the corporate sponsor must pay a nonrefundable processing fee per employee. Corporate sponsors may apply for multiple employees at once. A $2 million per employee gift upon completion of the employee’s vetting is evidence that the employee will substantially benefit the United States. The advantage of the Trump Corporate Gold Card is that corporate sponsors may cease sponsoring one employee and use the gift contribution tied to the prior application as a basis for sponsoring a new employee without a new $2 million gift. The Trump Corporate Gold Card is subject to a small annual maintenance fee and a transfer fee.",
    },
    {
      q: "What qualifies an applicant for the Trump Gold Card program?",
      a: "Applicants must be eligible for lawful permanent resident status, admissible to the United States, and a visa must be available.",
    },
    {
      q: "What legal classification do I receive as a Trump Gold Card holder?",
      a: "As appropriately determined by the Department of Homeland Security and subject to availability, an applicant receives lawful permanent resident status as an EB-1 or EB-2 visa holder.",
    },
    {
      q: "What are the tax implications under the Trump Gold Card program?",
      a: "Applicants will be treated similarly to other permanent residents and citizens.",
    },
    {
      q: "Can Trump Gold Card status be revoked?",
      a: "The Trump Gold Card is a visa; therefore, national security and other risks are a basis for revocation.",
    },
    {
      q: "What is the Trump Platinum Card?",
      a: "The Trump Platinum Card will allow individual applicants to reside in the United States for up to 270 days per year without being subject to tax on non-U.S. income. No more travel visas.",
    },
    {
      q: "Why is there a waiting list for the Trump Platinum Card and why should applicants apply now?",
      a: "The Trump Platinum Card has not been released yet. Applicants should join the waitlist now, as they will be processed on a first-come-first-served basis.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };


  

 
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-white">
      <div className="w-full p-2 flex justify-center border-b border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center justify-center text-xs">
          <img
            src="assets/img/usflag.svg"
            alt="US Flag"
            loading="lazy"
            width={20}
            height={12}
            className="mr-2"
          />
          <span className="text-gray-800">
            An official website of the United States government
          </span>
        </div>
      </div>
      <section className="flex-grow flex flex-col items-center justify-center px-4 md:px-8 pt-[116px] md:pt-[152px] lg:pt-[172px]">
        <div className="w-full md:max-w-6xl mx-auto flex flex-col items-center">
          <div className="relative flex justify-center items-center gap-8 md:gap-12 opacity-100">
            {/* Left Seal */}
            <div className="flex flex-col items-center">
              <img
                alt="USCIS Seal"
                src="assets/img/doc.svg"
                width={50}
                height={50}
                className="md:w-20 md:h-20"
              />
            </div>

            {/* Center Seal */}
            <img
              alt="US Government Seal"
              src="assets/img/pres_seal.png"
              width={120}
              height={120}
              className="md:w-[130px] md:h-[130px]"
            />

            {/* Right Seal */}
            <div className="flex flex-col items-center">
              <img
                alt="Department of Commerce Seal"
                src="assets/img/dhs.svg"
                width={50}
                height={50}
                className="md:w-20 md:h-20"
              />
            </div>
          </div>
          <div className="px-4 py-1 pt-8">
            <h1
              className="text-6xl md:text-8xl xl:text-9xl font-serif text-center tracking-tight px-4"
              style={{
                color: "#000",
                WebkitTextFillColor: "#000",
                fontFamily: '"Instrument Serif", serif',
                fontWeight: 500,
                letterSpacing: "-0.05em",
                lineHeight: "1.1",
                maxWidth: "650px",
                opacity: 1,
              }}
            >
              The Trump Gold
              <br />
              Card is Here.
            </h1>
          </div>
          <p
            className="my-4 md:mb-8 max-w-xl tracking-wide text-center text-lg md:text-2xl md:px-4 text-gray-600"
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              opacity: 1,
            }}
          >
            Unlock life in America.
          </p>
        </div>
        <div className="mt-[100px] mb-8 lg:mt-[140px] xl:px-[366px] px-4 md:pr-2">
          <img
            alt="Trump Card"
            src="assets/img/tc-card-hero-media.png"
            width={635}
            height={399}
            className="w-full max-w-[680px] h-auto mx-auto"
          />
        </div>
      </section>
      <div className="features-section-container section-padding">
        <div className="features-section">
          {/* Heading */}
          <div className="features-section-heading section-heading tracking-[-3.15px]">
            <h1>Exclusive Privileges.</h1>

            {/* Tab Buttons */}
            <div className="feature-nav-buttons">
              <button
                type="button"
                onClick={() => setActiveTab("individuals")}
                className={`feature-nav-button ${
                  activeTab === "individuals"
                    ? "feature-nav-button-active"
                    : ""
                }`}
              >
                For Individuals
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("business")}
                className={`feature-nav-button ${
                  activeTab === "business"
                    ? "feature-nav-button-active"
                    : ""
                }`}
              >
                For Business
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="card-container">
            {activeTab === "individuals" ? (
              <>
                {/* Gold Card */}
                <div className="card">
                  <div className="card-content text-center">
                    <div className="card-heading-icon flex justify-center mb-4">
                      <img
                        alt="An icon of a card surrounded by a laurel"
                        src="assets/img/flag.png"
                        className="w-16 h-16"
                      />
                    </div>
                    <div className="card-heading mb-2">
                      <h2 className="text-2xl font-serif leading-snug">
                        Trump <br /> Gold Card
                      </h2>
                    </div>
                    <div className="card-divider"></div>
                    <p>
                      For a processing fee and, after DHS vetting, a{" "}
                      <span className="font-semibold">$1 million contribution</span>, 
                      receive U.S. residency in record time with the Trump Gold Card.
                    </p>
                    <div className="card-button-container">
                      <button className="card-action-button">Apply Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* Platinum Card */}
                <div className="card relative">
                  <div className="coming-soon-tag absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    Coming Soon
                  </div>
                  <div className="card-content text-center">
                    <div className="card-heading-icon flex justify-center mb-4">
                      <img
                        alt="An icon of an American flag"
                        src="assets/img/laurel.png"
                        className="w-16 h-16"
                      />
                    </div>
                    <div className="card-heading mb-2">
                      <h2 className="text-2xl font-serif leading-snug">
                        Trump <br /> Platinum Card
                      </h2>
                    </div>
                    <div className="card-divider"></div>
                    <p>
                      Sign up now and secure your place on the waiting list for the
                      Trump Platinum Card. For a processing fee and, after DHS vetting, a{" "}
                      <span className="font-semibold">$5 million contribution</span>, you
                      will have the ability to spend up to 270 days in the United States
                      without being subject to U.S. taxes on non-U.S. income.
                    </p>
                    <div className="card-button-container">
                      <button className="card-action-button">Reserve Your Spot
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Corporate Gold Card */}
                <div className="card card-corporate">
                  <div className="card-content text-center">
                    <div className="card-heading-icon flex justify-center mb-4">
                      <img
                        alt="An icon of a globe surrounded by a laurel"
                        src="assets/img/icon-globe-laurel-2x.png"
                        className="w-16 h-16"
                      />
                    </div>
                    <div className="card-heading mb-2">
                      <h2 className="text-2xl font-serif leading-snug">
                        Trump Corporate <br /> Gold Card
                      </h2>
                    </div>
                    <div className="card-divider"></div>
                    <p>
                      For a <span className="font-semibold">$2 million contribution</span>,
                      receive U.S. residency in record time with the Trump Corporate Gold
                      Card for your employees. After a processing fee and DHS vetting,
                      onboard your preferred candidate. The Trump Corporate Gold Card
                      allows your business to transfer access from one employee and grant
                      it to another, with the cost of a transfer fee and DHS vetting. A
                      small annual maintenance fee will also apply.
                    </p>
                    <div className="card-button-container">
                      <button className="card-action-button">Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <div
        className="min-h-screen flex flex-col justify-center items-center text-black bg-[#FDF3EA] z-[1] py-[128px] max-[600px]:py-[100px] max-[500px]:py-[100px] max-[680px]:px-4"
        style={{
          backgroundImage: "url(assets/img/marble.jpg)",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center center",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          fontFamily: "'Instrument Sans', sans-serif",
        }}
      >
        {/* Heading */}
        <div className="text-center mb-8 md:mb-12 max-[500px]:mb-6">
          <h1 className="text-[90px] font-normal tracking-[-3.15px] leading-none max-[500px]:text-[48px] max-[500px]:tracking-[-0.95px] max-[375px]:text-[42px] max-[375px]:tracking-[-0.85px]">
            America&apos;s opportunities,
          </h1>
          <h1 className="text-[90px] font-normal tracking-[-3.15px] leading-none max-[500px]:text-[48px] max-[500px]:tracking-[-0.95px] max-[375px]:text-[42px] max-[375px]:tracking-[-0.85px]">
            accelerated.
          </h1>
        </div>

        {/* Card Image */}
        <div className="flex-1 flex items-center justify-center mb-8 md:mb-12 max-[500px]:mb-6">
          <img
            src="assets/img/tc-card-hero-media.png"
            alt="Card"
            className="max-w-[50%] pr-4 h-auto max-[500px]:max-w-[80%]"
          />
        </div>

        {/* Steps Grid */}
        <div className="w-full max-w-[1380px] mx-auto px-10 max-[680px]:px-4">
          <div className="grid grid-cols-3 gap-6 max-[680px]:grid-cols-1 max-[680px]:gap-8 max-[500px]:gap-6 max-[375px]:gap-4">
            
            {/* Step 1 */}
            <div className="flex flex-col">
              <div className="flex items-baseline gap-[6px] leading-[1.15] mb-[3px] max-[500px]:mb-[1px]">
                <h3 className="text-[17px] font-semibold text-black">
                  <span className="text-[17px] text-black/50 mr-2">01</span>
                  Submit Your Application
                </h3>
              </div>
              <p className="text-[17px] leading-[1.3] text-black font-normal tracking-[-0.2px] max-[500px]:text-sm">
                Your opportunity begins here, with your application and a
                nonrefundable processing fee. This is the first step to securing
                the Trump Gold Card.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col">
              <div className="flex items-baseline gap-[6px] leading-[1.15] mb-[3px] max-[500px]:mb-[1px]">
                <h3 className="text-[17px] font-semibold text-black">
                  <span className="text-[17px] text-black/50 mr-2">02</span>
                  Careful Consideration
                </h3>
              </div>
              <p className="text-[17px] leading-[1.3] text-black font-normal tracking-[-0.2px] max-[500px]:text-sm">
                United States Citizenship and Immigration Services facilitates an
                in-depth background check and process to vet the potential card
                holder.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col">
              <div className="flex items-baseline gap-[6px] leading-[1.15] mb-[3px] max-[500px]:mb-[1px]">
                <h3 className="text-[17px] font-semibold text-black">
                  <span className="text-[17px] text-black/50 mr-2">03</span>
                  Approval
                </h3>
              </div>
              <p className="text-[17px] leading-[1.3] text-black font-normal tracking-[-0.2px] max-[500px]:text-sm">
                Once an applicant is approved, a Trump Gold Card will be available
                for use throughout all 50 states and territories.
              </p>
            </div>
          </div>
        </div>
      </div>
      <main className="bg-black pt-[120px] pb-[120px] md:pt-[212px] md:pb-[212px] flex flex-col items-center justify-center px-4 md:px-8">
        <div className="max-w-8xl flex flex-col items-center justify-center mx-auto" style={{ minHeight: 600 }}>
          <form className="w-full space-y-2" onSubmit={handleSubmit}>
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full mb-6"
            >
              <h2
                className="text-left text-2xl md:text-3xl font-serif"
                style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, color: "#ffffff" }}
              >
                Apply Now
              </h2>
            </motion.div>

            {/* Name Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-1 md:gap-2 text-lg font-serif w-full"
            >
              <span
                className="text-4xl md:text-5xl lg:text-7xl font-serif md:pr-2 flex-shrink-0"
                style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 500, lineHeight: 1.2 }}
              >
                My name is
              </span>
              <input
                type="text"
                placeholder="(First, Last)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-transparent border-0 border-b-2 border-[rgba(255,255,255,0.3)] outline-none px-0 flex-1 min-w-[300px] md:min-w-[600px] focus:border-[rgba(255,255,255,0.6)] transition-colors text-4xl md:text-5xl lg:text-7xl py-2 md:py-3 placeholder:text-[rgba(255,255,255,0.4)]"
                style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 500, lineHeight: 1.2 }}
              />
            </motion.div>

            {/* Region & Card Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap items-center gap-3 md:gap-2 text-4xl font-serif"
            >
              <span
                className="text-4xl md:text-5xl lg:text-7xl font-serif md:pr-2"
                style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 500, lineHeight: 1.2 }}
              >
                from
              </span>
              <div className="flex-1 -mx-4 md:mx-0 px-4 md:px-0 md:w-[340px] md:max-w-[340px]">
                <button
                  type="button"
                  className="border border-[rgba(255,255,255,0.2)] pl-4 md:pl-8 pr-4 md:pr-8 py-3 md:py-4 outline-none w-full appearance-none focus:border-[rgba(255,255,255,0.4)] transition-colors text-base md:text-lg lg:text-xl align-middle text-left flex items-center justify-between bg-transparent rounded-4xl"
                  style={{
                    fontFamily: '"Instrument Sans", sans-serif',
                    color: "rgb(255, 255, 255)",
                    verticalAlign: "middle",
                  }}
                  onClick={() => setClickRegion(!clickRegion)}
                >
                  <span className="flex-1">Region</span>
                  <svg
                    className="w-3 h-2 md:w-3 md:h-2 transition-transform duration-200 flex-shrink-0 ml-2"
                    fill="none"
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth="1.5"
                    viewBox="0 0 12 8"
                  >
                    <path
                      d="M1 1.5L6 6.5L11 1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                {clickRegion && (
                  <div
                  className="absolute top-full left-0 w-full bg-black border border-[rgba(255,255,255,0.4)] border-t-0 rounded-b-4xl shadow-2xl z-50 overflow-hidden max-h-48 md:max-h-64 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.3)_rgba(0,0,0,0.1)] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-track]:rounded [&::-webkit-scrollbar-thumb]:bg-white/30 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-white/10 [&::-webkit-scrollbar-thumb:hover]:bg-white/50"
                  style={{ backdropFilter: "blur(20px)", opacity: 1, transform: "none" }}
                >
                  <button
                    type="button"
                    className="w-full text-left px-4 md:px-6 py-3 md:py-4 hover:bg-[rgba(255,255,255,0.05)] transition-all duration-150 text-sm md:text-base border-b border-[rgba(255,255,255,0.1)]"
                    style={{ fontFamily: '"Instrument Sans", sans-serif', color: "rgb(255, 255, 255)" }}
                  >
                    Asia (Including Middle East)
                  </button>

                  <button
                    type="button"
                    className="w-full text-left px-4 md:px-6 py-3 md:py-4 hover:bg-[rgba(255,255,255,0.05)] transition-all duration-150 text-sm md:text-base border-b border-[rgba(255,255,255,0.1)]"
                    style={{ fontFamily: '"Instrument Sans", sans-serif', color: "rgba(255, 255, 255, 0.87)" }}
                  >
                    North America
                  </button>

                  <button
                    type="button"
                    className="w-full text-left px-4 md:px-6 py-3 md:py-4 hover:bg-[rgba(255,255,255,0.05)] transition-all duration-150 text-sm md:text-base border-b border-[rgba(255,255,255,0.1)]"
                    style={{ fontFamily: '"Instrument Sans", sans-serif', color: "rgba(255, 255, 255, 0.737)" }}
                  >
                    Oceania
                  </button>

                  <button
                    type="button"
                    className="w-full text-left px-4 md:px-6 py-3 md:py-4 hover:bg-[rgba(255,255,255,0.05)] transition-all duration-150 text-sm md:text-base border-b border-[rgba(255,255,255,0.1)]"
                    style={{ fontFamily: '"Instrument Sans", sans-serif', color: "rgba(255, 255, 255, 0.608)" }}
                  >
                    Central America
                  </button>

                  <button
                    type="button"
                    className="w-full text-left px-4 md:px-6 py-3 md:py-4 hover:bg-[rgba(255,255,255,0.05)] transition-all duration-150 text-sm md:text-base border-b border-[rgba(255,255,255,0.1)]"
                    style={{ fontFamily: '"Instrument Sans", sans-serif', color: "rgba(255, 255, 255, 0.475)" }}
                  >
                    South America
                  </button>

                  <button
                    type="button"
                    className="w-full text-left px-4 md:px-6 py-3 md:py-4 hover:bg-[rgba(255,255,255,0.05)] transition-all duration-150 text-sm md:text-base border-b border-[rgba(255,255,255,0.1)]"
                    style={{ fontFamily: '"Instrument Sans", sans-serif', color: "rgba(255, 255, 255, 0.345)" }}
                  >
                    Caribbean
                  </button>

                  <button
                    type="button"
                    className="w-full text-left px-4 md:px-6 py-3 md:py-4 hover:bg-[rgba(255,255,255,0.05)] transition-all duration-150 text-sm md:text-base border-b border-[rgba(255,255,255,0.1)]"
                    style={{ fontFamily: '"Instrument Sans", sans-serif', color: "rgba(255, 255, 255, 0.3)" }}
                  >
                    Africa
                  </button>
                </div>
                )}
                
              </div>
              <span className="hidden md:inline text-4xl md:text-5xl lg:text-7xl font-serif md:pl-2">
                and I'm interested
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-wrap items-center gap-3 md:gap-2 text-lg font-serif"
            >
              <span className="hidden md:inline text-4xl md:text-5xl lg:text-7xl font-serif md:pr-2">
                in the
              </span>
              <div className="md:w-[340px]">
                <Select
                  value={card}
                  onChange={(option) => setCard(option.value)}
                  options={cardOptions}
                  placeholder="Trump Gold Card"
                  className="mobile-dropdown inline-dropdown"
                  styles={{
                    control: (base) => ({
                      ...base,
                      backgroundColor: "transparent",
                      borderColor: "rgba(255,255,255,0.2)",
                      color: "#ffffff",
                    }),
                    singleValue: (base) => ({ ...base, color: "#fff" }),
                  }}
                />
              </div>
              <span className="md:px-2 text-4xl md:text-5xl lg:text-7xl font-serif">for</span>
              <div className="md:w-[340px]">
                <Select
                  value={interest}
                  onChange={(option) => setInterest(option.value)}
                  options={interestOptions}
                  placeholder="Myself"
                  className="mobile-dropdown mobile-inline-dropdown"
                  styles={{
                    control: (base) => ({
                      ...base,
                      backgroundColor: "transparent",
                      borderColor: "rgba(255,255,255,0.2)",
                      color: "#ffffff",
                    }),
                    singleValue: (base) => ({ ...base, color: "#fff" }),
                  }}
                />
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex flex-wrap items-center gap-3 md:gap-2 text-lg"
            >
              <span className="text-4xl md:text-5xl lg:text-7xl font-serif md:pr-2">
                My email is
              </span>
              <div className="md:w-[500px] w-full">
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[rgba(255,255,255,0.2)] rounded-full px-4 md:px-8 py-3 md:py-4 outline-none focus:border-[rgba(255,255,255,0.4)] transition-colors text-base md:text-lg lg:text-xl"
                  style={{ fontFamily: "'Instrument Sans', sans-serif" }}
                  required
                />
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.25 }}
              className="pt-5 md:pt-15 flex justify-start"
            >
              <button
                type="submit"
                className={`px-8 py-3 rounded-full font-medium transition-colors ${
                  !email ? "bg-white/40 text-black cursor-not-allowed" : "bg-white text-black hover:bg-gray-100"
                }`}
                disabled={!email}
              >
                Submit
              </button>
            </motion.div>
          </form>
        </div>
      </main>
      <div className="bg-[#F5F5F7] md:px-4 md:py-[160px] py-[88px] text-gray-800">
      <h2 className="text-4xl text-[60px] md:text-[90px] text-center !mb-[112px] md:tracking-[-3.15px] tracking-[-1.15px]" style={{lineHeight:'1'}}>
        Essential Information
        <br />
        and Guidance
      </h2>

      {faqs.map((faq, index) => (
        <div key={index} className="faq-item">
          {/* Question */}
          <div className="faq-question">
            <button
              className="accordion-trigger flex items-center justify-between w-full"
              aria-expanded={activeIndex === index}
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.q}</span>
              <motion.img
                src="assets/img/icon-faq.svg"
                alt="an arrow icon"
                animate={{ rotate: activeIndex === index ? 0 : 180 }}
                transition={{ duration: 0.25, ease: [0.5, 0, 0, 1] }}
                className="accordion-trigger-icon"
              />
            </button>
          </div>

          {/* Answer */}
          <div
            className="accordion-content overflow-hidden"
            aria-hidden={activeIndex !== index}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{
                opacity: activeIndex === index ? 1 : 0,
                y: activeIndex === index ? 0 : -20,
              }}
              transition={{ duration: 0.25 }}
            >
              <p>{faq.a}</p>
            </motion.div>
          </div>

          {/* Divider */}
          <div
            className={`faq-divider ${
              activeIndex === index ? "faq-divider-active" : ""
            }`}
          />
        </div>
      ))}
    </div>
      <div className="footer-container">
        <footer className="eagle-footer">
          <div className="eagle-footer-content">
            <p className="stagger-text-container eagle-footer-eyebrow">
              <span className="stagger-text-element animate">The</span>
              <span className="stagger-text-element animate">Trump</span>
              <span className="stagger-text-element animate">Gold</span>
              <span className="stagger-text-element animate">Card</span>
            </p>
            <h2 className="stagger-text-container eagle-footer-heading">
              <span className="stagger-text-element animate">Submit</span>
              <span className="stagger-text-element animate">Your</span>
              <br className="stagger-text-element animate" />
              <span className="stagger-text-element animate">Application</span>
            </h2>
          </div>

          <div className="footer-eagle-v2">
            <div className="footer-eagle-v2-head">
              <div className="footer-sequence">
                <img
                  className="eagle-footer-image"
                  alt="Eagle animation frame"
                  loading="eager"
                  src="assets/img/comp_2_00438.png"
                />
              </div>
              <div className="footer-eagle-body">
                <img
                  src="assets/img/footer-eagle-w-card.png"
                  alt="Footer padding"
                  loading="eager"
                />
              </div>
            </div>
            <div className="footer-padding">
              <img src="assets/img/footer-padding-btm.png" alt="Footer padding" />
            </div>
          </div>
        </footer>

        <footer className="absolute bottom-0 left-0 right-0 w-full z-10">
          <div className="relative bg-white/5 backdrop-blur-[50px] border-t border-white/25 overflow-hidden">
            <div className="relative z-10">
              <div className="hidden md:block">
                <div className="flex flex-col justify-between h-full">
                  <div className="relative z-10 text-center py-8 lg:py-12 px-4">
                    <img
                      alt="The Trump Gold Card"
                      width={400}
                      height={80}
                      className="w-full h-auto"
                      src="assets/img/footer-new.png"
                    />
                  </div>
                </div>
              </div>

              <div className="block md:hidden">
                <div className="flex flex-col">
                  <div className="relative z-10 text-center p-4">
                    <img
                      alt="The Trump Gold Card"
                      width={400}
                      height={80}
                      className="w-full h-auto"
                      src="assets/img/footer-new.png"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
      <div
        className="w-full bg-neutral-50/92 backdrop-blur-md"
        role="contentinfo"
        aria-label="Brand footer"
      >
        <div className="relative mx-auto px-10 md:py-[80px] py-[40px] flex items-center justify-between">
          <div
            className="text-[#0A0A0A] text-center w-full font-medium md:text-base text-xs leading-none tracking-[-0.32px] uppercase"
            style={{
              fontFamily:
                '"PP Neue Montreal", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"',
            }}
          >
            DESIGNED IN DC BY
            <br />
            THE{" "}
            <a
              href="/"
              className="hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              NATIONAL DESIGN STUDIO
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
