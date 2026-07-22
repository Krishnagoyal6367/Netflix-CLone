import React from "react";

const Netflix = () => {
  const movies = [
    {
      title: "Stranger Things",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
    },
    {
      title: "Wednesday",
      image:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600",
    },
    {
      title: "Money Heist",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600",
    },
    {
      title: "The Witcher",
      image:
        "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600",
    },
    {
      title: "Squid Game",
      image:
        "https://images.unsplash.com/photo-1460881680858-30d872d5b530?w=600",
    },
    {
      title: "Dark",
      image:
        "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?w=600",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-4 md:px-8 py-4 fixed w-full z-50 bg-black/40 backdrop-blur-sm">
        <h1 className="text-red-600 text-3xl md:text-5xl font-bold">
          NETFLIX
        </h1>

        <div className="flex items-center gap-2 md:gap-4">
          <select
            name="Language"
            id="Language"
            className="text-white bg-black/50 border border-gray-500 px-2 py-1 rounded text-sm md:text-base"
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>

          <button className="bg-red-600 hover:bg-red-700 px-3 md:px-4 py-2 rounded text-sm md:text-base">
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="min-h-screen bg-cover bg-center flex items-center justify-center text-center px-4"
        style={{
          backgroundImage:
            "url('https://assets.nflxext.com/ffe/siteui/vlv3/a565a928-abda-47bd-860a-55be00b7fefc/web/IT-en-20260615-TRIFECTA-perspective_43f7bd1b-0c75-40d9-9850-f9b5394b3e91_large.jpg')",
        }}
      >
        <div className="bg-black/70 p-6 md:p-10 rounded-lg max-w-4xl w-full">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
            Unlimited Movies, TV 
            <br />
            Shows and More
          </h1>

          <p className="text-lg md:text-2xl mb-4">
            Start at JPY 890. Cancel anytime.
          </p>

          <p className="text-sm md:text-lg mb-6">
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>

          <div className="flex flex-col md:flex-row gap-3 justify-center items-center">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full md:w-100 h-12 px-4 bg-black/60 text-white placeholder:text-gray-400 border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-red-600"
            />

            <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded text-lg font-semibold">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="px-4 md:px-8 py-12 bg-black">
        {/* Offer Card */}
        <div className="bg-gray-800 text-white p-4 md:p-6 rounded-lg mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="font-bold text-xl md:text-2xl">
              The Netflix you love for just JPY 890.
            </h3>

            <p className="text-sm md:text-base mt-2">
              Get our most affordable, ad-supported plan.
            </p>
          </div>

          <button className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
            Learn More
          </button>
        </div>

        {/* Trending Heading */}
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Trending Now
        </h2>

        {/* Movies Slider */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {movies.map((movie, index) => (
            <div
              key={index}
              className="min-w-45 sm:min-w-45 md:min-w-62.5 bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition duration-300 shrink-0"
            >
      <img
        src={movie.image}
        alt={movie.title}
        className="h-48 sm:h-56 md:h-72 w-full object-cover"
      />

      <div className="p-3 md:p-4">
        <h3 className="font-semibold text-sm md:text-lg">
          {movie.title}
        </h3>

        <button className="mt-3 w-full bg-red-600 hover:bg-red-700 py-2 rounded text-sm md:text-base">
          Watch Now
        </button>
      </div>
    </div>
  ))}
</div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 px-6 md:px-20 py-12 border-t border-gray-800">
  <div className="text-center py-8 border-t border-gray-800">
  <p className="text-lg mb-4">
    Ready to watch? Enter your email to create or restart your membership.
  </p>

  <div className="flex flex-col md:flex-row justify-center gap-3">
    <input
      type="email"
      placeholder="Email address"
      className="bg-black border border-gray-600 px-4 py-3 rounded w-full md:w-100 text-white"
    />

    <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded font-semibold">
      Get Started &gt;
    </button>
  </div>
</div>
  <p className="mb-8">
    Questions? Call{" "}
    <a
      href="tel:0008009191743"
      className="underline hover:text-white"
    >
      000-800-919-1743
    </a>
  </p>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
    <div className="flex flex-col gap-3">
      <a href="#" className="hover:underline">FAQ</a>
      <a href="#" className="hover:underline">Media Centre</a>
      <a href="#" className="hover:underline">Ways to Watch</a>
      <a href="#" className="hover:underline">Cookie Preferences</a>
      <a href="#" className="hover:underline">Speed Test</a>
    </div>

    <div className="flex flex-col gap-3">
      <a href="#" className="hover:underline">Help Centre</a>
      <a href="#" className="hover:underline">Investor Relations</a>
      <a href="#" className="hover:underline">Terms of Use</a>
      <a href="#" className="hover:underline">Corporate Information</a>
      <a href="#" className="hover:underline">Legal Notices</a>
    </div>

    <div className="flex flex-col gap-3">
      <a href="#" className="hover:underline">Account</a>
      <a href="#" className="hover:underline">Jobs</a>
      <a href="#" className="hover:underline">Privacy</a>
      <a href="#" className="hover:underline">Contact Us</a>
      <a href="#" className="hover:underline">Only on Netflix</a>
    </div>

    <div className="flex flex-col gap-3">
      <a href="#" className="hover:underline">Gift Cards</a>
      <a href="#" className="hover:underline">Media Room</a>
      <a href="#" className="hover:underline">Netflix Shop</a>
      <a href="#" className="hover:underline">Support</a>
      <a href="#" className="hover:underline">Blog</a>
    </div>
  </div>

  <div className="mt-8">
    <select className="bg-black border border-gray-600 text-white px-4 py-2 rounded">
      <option>🌐 English</option>
      <option>हिन्दी</option>
    </select>
  </div>

  <p className="mt-8 text-sm text-gray-500">
    Netflix Clone © 2026
  </p>
</footer>
    </div>
  );
};

export default Netflix;