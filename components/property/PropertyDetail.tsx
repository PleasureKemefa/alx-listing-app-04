interface PropertyDetailProps {
  property: {
    name: string;
    description: string;
    image: string;
    price: number;
    rating: number;
    location: string;
  };
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ property }) => {
  return (
    <div className="container mx-auto p-6">
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-80 object-cover rounded-lg"
      />

      <h1 className="text-2xl font-bold mt-4">{property.name}</h1>
      <p className="text-gray-600">{property.location}</p>

      <div className="mt-2 flex items-center gap-2">
        <span>⭐ {property.rating}</span>
        <span className="font-semibold">${property.price}/night</span>
      </div>

      <p className="mt-4 text-gray-700">{property.description}</p>
    </div>
  );
};

export default PropertyDetail;
