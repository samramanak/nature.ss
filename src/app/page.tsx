"use client";
import Image from "next/image";

export default function NaturePage() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-black/40 backdrop-blur-md">
        <h1 className="text-2xl font-bold">🌿 Nature Project</h1>
        <div className="space-x-6">
          <a href="#home" className="hover:text-yellow-200">Home</a>
          <a href="#gallery" className="hover:text-yellow-200">Gallery</a>
          <a href="#about" className="hover:text-yellow-200">About</a>
          <a href="#contact" className="hover:text-yellow-200">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="text-center p-16">
        <h2 className="text-5xl font-extrabold mb-6">Explore The Beauty of Nature</h2>
        <p className="max-w-2xl mx-auto text-lg">From forests to rivers, nature heals and inspires us every day.</p>
      </section>

      {/* Gallery with 5 Pics */}
      <section id="gallery" className="p-10 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Image src="/n1.jpg" alt="Nature 1" width={500} height={300} className="rounded-xl shadow-lg" />
        <Image src="/n2.jpg" alt="Nature 2" width={500} height={300} className="rounded-xl shadow-lg" />
        <Image src="/n3.jpg" alt="Nature 3" width={500} height={300} className="rounded-xl shadow-lg" />
        <Image src="/n4.jpg" alt="Nature 4" width={500} height={300} className="rounded-xl shadow-lg" />
        <Image src="/n5.jpg" alt="Nature 5" width={500} height={300} className="rounded-xl shadow-lg" />
      </section>

      {/* About */}
      <section id="about" className="p-16 bg-black/30 text-center">
        <h2 className="text-4xl font-bold mb-6">About Nature</h2>
        <p className="max-w-3xl mx-auto">
          Nature is a source of peace and inspiration. Protecting our environment ensures a better future.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="p-16 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="mb-6">Want to join our nature community? Reach out today!</p>
        <input type="text" placeholder="Your Name" className="p-3 rounded-md w-64 text-black" />
        <button className="ml-4 px-6 py-3 rounded-lg bg-yellow-400 text-black font-bold hover:bg-yellow-500">
          Submit
        </button>
      </section>
    </main>
  );
}
