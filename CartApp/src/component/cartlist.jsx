 function Cartlist({
  cart,
  increment,
  decrement,
}) {
  return (
    <div className="flex-1">

      {cart.map((item) => (

        <div
          key={item.id}
          className="flex items-center justify-between py-5 border-b border-gray-100"
        >

          {/* Left Side */}
          <div className="flex gap-4">

            {/* Image */}

            <div className="w-20 h-20 bg-[#FFF5F2] rounded-2xl flex items-center justify-center">

              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 object-contain"
              />

            </div>

            {/* Product Details */}

            <div className="flex flex-col justify-center">

              <h2 className="text-[20px] font-semibold text-gray-900">
                {item.name}
              </h2>

              <p className="text-gray-500 text-sm">
                {item.category}
              </p>

              <p className="text-gray-500 text-sm">
                {item.weight}
              </p>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex flex-col items-end gap-3">

            {/* Quantity */}

            <div className="flex items-center gap-5 bg-[#FFF5F2] px-4 py-2 rounded-full">

              <button
                onClick={() => decrement(item.id)}
                className="text-xl"
              >
                -
              </button>

              <span className="font-medium">
                {String(item.quantity).padStart(2, "0")}
              </span>

              <button
                onClick={() => increment(item.id)}
                className="text-xl"
              >
                +
              </button>

            </div>

            {/* Price */}

            <p className="text-2xl font-bold">
              ${item.price.toFixed(2)}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
}
export default Cartlist;