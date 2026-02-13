// components/EcomSection.jsx
const EcomSection = () => {
  // Mock data for products. In a real app, this would come from an API or a database.
  const products = [
    {
      id: 1,
      name: "High-Quality Wooden Chess Set",
      description: "Chess Board Set Wooden Magnetic Portable Board Game Compact & Folding - Classic Travel Chess for Kids & Adults (9.5 x 9.7 inch)",
      imageUrl: "https://m.media-amazon.com/images/I/71RuPy2YOwL._SL1500_.jpg",
      affiliateLink: "https://amzn.to/461XiC7",
    },
	{
      id: 2,
      name: "Kraft Collectible Brass Chess Pieces",
      description: "StonKraft Collectible Complete Brass Chess Game Board Set With 100% Brass Chess Pieces Chessman Coins Pawns,for adult",
      imageUrl: "https://m.media-amazon.com/images/I/714Kk0mtU8L._SL1500_.jpg",
      affiliateLink: "https://amzn.to/4aAvaHz",
    },
    {
      id: 3,
      name: "Complete Book Chess-Strategy Grandmaster",
      description: "Complete Book of Chess Strategy: Grandmaster Techniques from A to Z.",
      imageUrl: "https://m.media-amazon.com/images/I/611PVgAmCHL._SL1400_.jpg",
      affiliateLink: "https://amzn.to/4rIdRey",
    },
    {
      id: 4,
      name: "Digital Chess Clock",
      description: "Abstract Digital Chess Clock (Multicolour, 130 x 30 mm) for 4 years and up",
      imageUrl: "https://m.media-amazon.com/images/I/51XjFTt7UsL._SL1000_.jpg",
      affiliateLink: "https://amzn.to/3ZwkODA",
    },
  ];

  return (
    <div className="mt-10 p-8 bg-gray-800 rounded-xl shadow-lg text-white">
      <h2 className="text-3xl font-bold text-yellow-400 mb-6 text-center">Recommended Products</h2>
      <p className="text-neutral-400 text-center mb-8">
        Take your game to the next level with premium essentials we actually use.
      </p>
      
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => {
          const url = (() => {
            try {
              const u = new URL(product.affiliateLink)
              u.searchParams.set('utm_source', 'mateinstyle.com')
              u.searchParams.set('utm_medium', 'shop')
              u.searchParams.set('utm_campaign', 'launch')
              return u.toString()
            } catch {
              return product.affiliateLink
            }
          })()
          return (
          <div
            key={product.id}
            className="bg-gray-700 rounded-lg overflow-hidden shadow-lg transform transition-transform duration-200 hover:scale-105"
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
            <div className="p-4 flex flex-col space-y-3">
              <h3 className="text-xl font-bold">{product.name}</h3>
              <p className="text-neutral-400 text-sm flex-grow">{product.description}</p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => (window as any).plausible?.('affiliate_click', { props: { name: product.name, id: product.id } })}
                className="w-full text-center py-2 px-4 rounded-md font-semibold bg-orange-500 text-white transition-colors duration-200 hover:bg-orange-600"
              >
                Buy on Amazon
              </a>
            </div>
          </div>
        )})}
      </div>
      <p className="text-xs text-neutral-500 mt-6 text-center">Affiliate disclosure: We may earn a small commission from qualifying purchases at no extra cost to you.</p>
    </div>
  );
};

export default EcomSection;