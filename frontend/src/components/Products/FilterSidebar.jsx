import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export const FilterSidebar = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const [filters , setFilters] = useState({
        category: "",
        frame: "",
        frameFcolor: "",
        size: [],
        medium: [],
        subject: [],
        minPrice: 0,
        maxPrice: 10000,
    });

    const  [priceRange, setPriceRange] = useState([0, 100]);

    const categories = ["Painting", "Photograph"];

    const frame = ["Framed", "Unframed"];

    const frameFcolors = [
        "Red",
        "Blue",
        "Black",
        "Green",
        "Yellow",
        "Gray",
        "White",
        "Pink",
        "Beige",
        "Navy",
    ];

    const sizes = ["S","M","L","XL"]

    const mediums = [
        "Canvas",
        "Acrylic",
        "Oil",
        "Watercolor",
        "Gouache",
        "Ink",
        "Fresco",
        "Tempera",
        "Digital",
        "Spray",
        "Mixed Media",
    ];

    const subjects = [
        "Portraits",
        "Landscapes",
        "Abstract ",
        "Still Life",
        "Cityscapes",
        "Seascapes",
        "Mythologicals",
        "Wildlife",
        "Fantasy",
        "Floral",
        "Cultural",
        "Historical",
        "Minimalist",
        "Geometric",
        "Calligraphy",
      ];

      useEffect(() => {
        const params = Object.fromEntries([...searchParams]);

        setFilters({
            category: params.category || "",
            frame: params.frame || "",
            frameFcolors: params.frameFcolors || "",
            size: params.size? params.size.split(",") : [],
            medium: params.medium? params.medium.split(",") : [],
            subject: params.subject? params.subject.split(",") : [],
            minPrice: params.minPrice || 0,
            maxPrice: params.maxPrice || 10000,
        });
        setPriceRange([0, params.maxPrice || 10000]);}, [searchParams]);

        const handleFilterChange = (e) => {
            const{ name, value, checked, type } = e.target;
            let newFilters = {...filters };
        if (type === "checkbox") {
            if(checked) {
                newFilters[name] = [...(newFilters[name] || []), value];
            } else {
                newFilters[name] = newFilters[name].filter((item) => item != value);
            }
        } else {
            newFilters[name] = value;
        }
        setFilters(newFilters);
        updateURLParams(newFilters);
        };

        const updateURLParams = (newFilters) => {
            const params = new URLSearchParams();
            Object.keys(newFilters).forEach((key) => {
                if (Array.isArray(newFilters[key]) && newFilters[key].length > 0 ) {
                    params.append(key, newFilters[key].join(","));
                } else if (newFilters[key]) {
                    params.append(key, newFilters[key]);
                }
            });
            setSearchParams(params);
            navigate(`?${params.toString()}`); 
        };

        const handlePriceChange = (e) => {
            const newPrice = e.target.value;
            setPriceRange([0, newPrice])
            const newFilters = {...filters, minPrice: 0, maxPrice: newPrice};
            setFilters(filters);
            updateURLParams(newFilters);
        }; 

  return (
    <div className="p-4">
        <h3 className="text-xl font-medium text-gray-800 mb-4">Filter
        </h3>
        {/* Category Filter */}
        <div className="mb-6">
            <label className="block text-gray-600 font-medium mb-2">
                Category
            </label>
            {categories.map((category) => (
                <div key={category} className="flex items-center mb-1">
                    <input
                     type="radio"
                      name="category"
                      value={category}
                      onChange={handleFilterChange}
                      checked={filters.category === category}
                       className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"/>
                    <span className="text-gray-700 ">{category}</span>
                </div>
            ))}
        </div>
        {/* Frame Filter */}
        <div className="mb-6">
            <label className="block text-gray-600 font-medium mb-2">
                Frame
            </label>
            {frame.map((frame) => (
                <div key={frame} className="flex items-center mb-1">
                    <input 
                    type="radio" 
                    name="frame" 
                    value={frame}
                    onChange={handleFilterChange}
                    checked={filters.frame === frame}
                    className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"/>
                    <span className="text-gray-700 ">{frame}</span>
                </div>
            ))}
        </div>
        {/* Frame color filter */}
        <div className="mb-6 ">
            <label className="bloc text-gray-600 font-medium mb-2">
                Frame Color
                </label>
            <div className="flex flex-wrap gap-2">
                {frameFcolors.map((frameFcolor) => (
                    <button key={frameFcolor}
                    name="frameFcolor"
                    value={frameFcolor}
                    onClick={handleFilterChange}
                    className={`w-8 h-8 rounded-full border border-gray-300
                     cursor-pointer transition hover:scale-105 ${filters.frameFcolor === frameFcolor ?
                        "ring-2 ring-blue-500" : ""
                     }`}
                        style={{backgroundColor: frameFcolor.toLowerCase()}}>   
                    </button>
                ))}
            </div>
        </div>
        {/* size filter */}
        <div className="mb-6">
            <label className="block text-gray-600 font-medium mb-2">
                Size
            </label>
            {sizes.map((size) => (
                <div key={size} className="flex items-center mb-1">
                    <input 
                    type="checkbox" 
                    name="size"
                    value={size}
                    onChange={handleFilterChange}
                    checked={filters.size.includes(size)}
                    className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"/>
                    <span className="text-gray-700">{size}</span>
                </div>
            ))}
        </div>
        {/* medium filter */}
        <div className="mb-6">
            <label className="block text-gray-600 font-medium mb-2">
                Medium
            </label>
            {mediums.map((medium) => (
                <div key={medium} className="flex items-center mb-1">
                    <input 
                    type="checkbox" 
                    name="medium"
                    value={medium}
                    onChange={handleFilterChange}
                    checked={filters.medium.includes(medium)}
                    className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"/>
                    <span className="text-gray-700">{medium}</span>
                </div>
            ))}
        </div>
        {/* subject filter */}
        <div className="mb-6">
            <label className="block text-gray-600 font-medium mb-2">
                Subject
            </label>
            {subjects.map((subject) => (
                <div key={subject} className="flex items-center mb-1">
                    <input 
                    type="checkbox" 
                    name="subject" 
                    value={subject}
                    onChange={handleFilterChange}
                    checked={filters.subject.includes(subject)}
                    className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"/>
                    <span className="text-gray-700">{subject}</span>
                </div>
            ))}
        </div>
         {/* price range filter */}
         <div className="mb-8">
            <label className="block text-gray-600 font-medium mb-2">
                Price Range
            </label>
            <input
            type="range"
            name="pricerange"
            min={0}
            max={10000}
            value={priceRange[1]}
            onChange={handlePriceChange}
            className="w-full bg-gray-300 rounded-lg appearance-none cursor-pointer "
            />
            <div className="flex justify-between text-gray-600 mt-2">
                <span>रु0</span>
                <span>रु{priceRange[1]}</span>
            </div>
         </div>
    </div>
  ) 
};

export default FilterSidebar;