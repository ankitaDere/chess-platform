// components/EcomSection.jsx
const EcomSection = () => {
  // Mock data for products. In a real app, this would come from an API or a database.
  const products = [
    {
      id: 1,
      name: "High-Quality Wooden Chess Set",
      description: "A beautiful, handcrafted chess set for serious players. Perfect for home or tournament play.",
      imageUrl: "https://placehold.co/400x300/1e293b/d4d4d4?text=Wooden+Chess+Set",
      affiliateLink: "https://www.amazon.com/your-affiliate-link-here",
    },
    {
      id: 2,
      name: "Tactical Chess Puzzles Book",
      description: "Improve your tactical vision with over 1000 expertly crafted chess puzzles.",
      imageUrl: "https://placehold.co/400x300/1e293b/d4d4d4?text=Chess+Puzzles+Book",
      affiliateLink: "https://www.amazon.com/your-affiliate-link-here",
    },
    {
      id: 3,
      name: "Digital Chess Clock",
      description: "Professional digital clock for timed games. Easy to use and reliable for all formats.",
      imageUrl: "https://placehold.co/400x300/1e293b/d4d4d4?text=Digital+Clock",
      affiliateLink: "https://www.amazon.com/your-affiliate-link-here",
    },
  ];

  return (
    <div className="mt-10 p-8 bg-gray-800 rounded-xl shadow-lg text-white">
      <h2 className="text-3xl font-bold text-yellow-400 mb-6 text-center">Recommended Products</h2>
      <p className="text-neutral-400 text-center mb-8">
        Take your game to the next level with these great products.
      </p>
      
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gray-700 rounded-lg overflow-hidden shadow-lg transform transition-transform duration-200 hover:scale-105"
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 flex flex-col space-y-3">
              <h3 className="text-xl font-bold">{product.name}</h3>
              <p className="text-neutral-400 text-sm flex-grow">{product.description}</p>
              <a
                href={product.affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2 px-4 rounded-md font-semibold bg-orange-500 text-white transition-colors duration-200 hover:bg-orange-600"
              >
                Buy on Amazon
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EcomSection;