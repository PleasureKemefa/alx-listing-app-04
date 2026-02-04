interface PropertyCardProps {
  property: {
    id: number;
    name: string;
    price: number;
    image: string;
    rating: number;
    location: string;
  };
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold">{property.name}</h3>
        <p className="text-sm text-gray-500">{property.location}</p>

        <div className="flex justify-between items-center mt-2">
          <span className="font-bold">${property.price}/night</span>
          <span className="text-sm text-gray-600">⭐ {property.rating}</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
