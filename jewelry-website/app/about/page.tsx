export default function AboutPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About LuxeJewels
          </h1>
          <p className="text-xl text-gray-600">
            Crafting timeless elegance since 1995
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-amber-50 to-gray-100 rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                LuxeJewels was founded with a simple yet profound vision: to create jewelry that tells a story, captures moments, and celebrates life's most precious occasions. For over 25 years, we have been dedicated to the art of fine jewelry craftsmanship.
              </p>
              <p>
                Each piece in our collection is meticulously handcrafted by our master artisans, who bring decades of experience and an unwavering commitment to excellence. We source only the finest materials—from ethically sourced diamonds to lustrous pearls and precious metals—ensuring that every creation meets our exacting standards.
              </p>
              <p>
                Our passion extends beyond creating beautiful jewelry. We believe in building lasting relationships with our clients, understanding their unique stories, and helping them find or create pieces that will be treasured for generations to come.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">💎</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Quality First
              </h3>
              <p className="text-gray-600">
                We never compromise on quality. Every piece undergoes rigorous quality control to ensure it meets our high standards.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Ethical Sourcing
              </h3>
              <p className="text-gray-600">
                We are committed to responsible sourcing practices, ensuring our materials are ethically and sustainably obtained.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">✨</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Timeless Design
              </h3>
              <p className="text-gray-600">
                Our designs blend classic elegance with contemporary style, creating pieces that remain beautiful for years to come.
              </p>
            </div>
          </div>
        </div>

        {/* Craftsmanship Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Master Craftsmanship
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our team of skilled artisans combines traditional techniques with modern innovation. Each piece is carefully crafted by hand, ensuring attention to every detail—from the initial design sketch to the final polish.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We take pride in our work and stand behind every piece we create. That's why all LuxeJewels jewelry comes with a lifetime guarantee, reflecting our confidence in the quality and durability of our craftsmanship.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
