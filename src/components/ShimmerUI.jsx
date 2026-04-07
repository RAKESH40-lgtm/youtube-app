import React from 'react'

const ShimmerUI = () => {

    return (
        <div className="flex flex-wrap justify-start">
            {Array.from({ length: 12 }).map((_, idx) => (
                <div
                    key={idx}
                    className="p-2 w-60 m-3 h-72 shadow-md flex flex-col animate-pulse bg-white rounded-lg"
                >
                    {/* Thumbnail placeholder */}
                    <div className="w-full h-44 bg-gray-300 rounded-lg mb-3"></div>

                    {/* Avatar & Text placeholders */}
                    <div className="flex gap-3 flex-1">
                        {/* Avatar */}
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0"></div>

                        {/* Text blocks */}
                        <div className="flex flex-col flex-1 justify-between overflow-hidden">
                            <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
                            <div className="h-3 bg-gray-300 rounded w-3/4 mb-1"></div>
                            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ShimmerUI
