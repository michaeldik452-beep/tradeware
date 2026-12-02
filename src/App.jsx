import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Classic Oversized T-Shirt",
    category: "T-Shirts",
    price: 18500,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
    colors: ["Black", "White", "Cream"],
    description: "A comfortable oversized essential designed for everyday style."
  },
  {
    id: 2,
    name: "Premium Streetwear Jacket",
    category: "Jackets",
    price: 45000,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700",
    colors: ["Black", "Brown"],
    description: "A modern streetwear jacket with a clean, versatile finish."
  },
  {
    id: 3,
    name: "Casual Smart Shirt",
    category: "Shirts",
    price: 25000,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700",
    colors: ["White", "Blue", "Black"],
    description: "A smart casual shirt for relaxed and polished occasions."
  },
  {
    id: 4,
    name: "Everyday Sneakers",
    category: "Shoes",
    price: 55000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    colors: ["Red", "Black", "White"],
    description: "A bold everyday sneaker designed to complete your outfit."
  },
  {
    id: 5,
    name: "Minimalist Hoodie",
    category: "Hoodies",
    price: 32000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700",
    colors: ["Black", "Grey", "Cream"],
    description: "A soft and relaxed hoodie for comfortable everyday wear."
  },
  {
    id: 6,
    name: "Premium Casual Trousers",
    category: "Trousers",
    price: 28000,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700",
    colors: ["Black", "Brown"],
    description: "Versatile trousers for casual and smart outfits."
  }
];

const sizes = ["S", "M", "L", "XL", "XXL"];

const money = (price) =>
  "₦" + price.toLocaleString("en-NG");

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const [checkoutOpen, setCheckoutOpen] = useState(false);

const [customer, setCustomer] = useState({
  fullName: "",
  phone: "",
  email: "",
  state: "",
  city: "",
  address: ""
});

  const categories = [
    "All", "T-Shirts", "Jackets", "Shirts",
    "Shoes", "Hoodies", "Trousers"
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  function openProduct(product) {
    setSelectedProduct(product);
    setSelectedSize("M");
    setSelectedColor(product.colors[0]);
  }

  function addToCart(product, size, color) {
    const key = `${product.id}-${size}-${color}`;

    setCart((current) => {
      const existing = current.find((item) => item.key === key);

      if (existing) {
        return current.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...current,
        {
          ...product,
          key,
          size,
          color,
          quantity: 1
        }
      ];
    });

    setSelectedProduct(null);
  }

  function changeQuantity(key, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(key) {
    setCart((current) =>
      current.filter((item) => item.key !== key)
    );
  }

  return (
    <div className="website">

      <div className="announcement">
        FREE DELIVERY ON SELECTED ORDERS
      </div>

      <header className="navbar">
        <a className="logo" href="#home">
          TRADEWARE<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="cart" onClick={() => setCartOpen(true)}>
          BAG ({cartCount})
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-text">
          <p>THE NEW COLLECTION</p>
          <h2>STYLE IS A<br />STATEMENT.</h2>

          <p className="description">
            Discover modern menswear designed
            for confidence, comfort and individuality.
          </p>

          <a href="#shop" className="shop-button">
            EXPLORE COLLECTION →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200"
            alt="Modern fashion collection"
          />
        </div>
      </section>

      <section className="intro" id="about">
        <p>NOT JUST CLOTHING. IT'S YOUR IDENTITY.</p>
        <h2>Elevate your everyday style.</h2>
      </section>

      <section className="shop-section" id="shop">
        <p className="small-title">CURATED FOR YOU</p>
        <h2>SHOP THE COLLECTION</h2>

        <input
          className="search-input"
          type="search"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="products">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-photo">
                <img src={product.image} alt={product.name} />

                <button
                  className="view-product"
                  onClick={() => openProduct(product)}
                >
                  VIEW PRODUCT
                </button>
              </div>

              <p>{product.category}</p>
              <h3>{product.name}</h3>
              <strong>{money(product.price)}</strong>

              <button
                className="add-button"
                onClick={() => openProduct(product)}
              >
                SELECT OPTIONS +
              </button>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">
            No products found. Try another search.
          </p>
        )}
      </section>

      <section className="promo">
        <p>YOUR STYLE. YOUR RULES.</p>
        <h2>LOOK GOOD. FEEL DIFFERENT.</h2>
        <a href="#shop">SHOP NOW →</a>
      </section>

      <section className="contact" id="contact">
        <h2>NEED HELP WITH YOUR ORDER?</h2>
        <p>Contact the Tradeware team.</p>
        <a href="https://wa.me/2340000000000">
          CHAT WITH US ON WHATSAPP
        </a>
      </section>

      <footer>
        <h2>TRADEWARE.</h2>
        <p>STYLE THAT SPEAKS. © 2026</p>
      </footer>

      {selectedProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-details">
              <p className="small-title">
                {selectedProduct.category}
              </p>

              <h2>{selectedProduct.name}</h2>
              <h3>{money(selectedProduct.price)}</h3>

              <p>{selectedProduct.description}</p>

              <h4>SELECT SIZE</h4>

              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={selectedSize === size ? "chosen" : ""}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <h4>SELECT COLOUR</h4>

              <div className="color-options">
                {selectedProduct.colors.map((color) => (
                  <button
                    key={color}
                    className={selectedColor === color ? "chosen" : ""}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>

              <button
                className="add-button modal-add"
                onClick={() =>
                  addToCart(
                    selectedProduct,
                    selectedSize,
                    selectedColor
                  )
                }
              >
                ADD TO BAG — {money(selectedProduct.price)}
              </button>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="cart-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-heading">
              <h2>YOUR BAG ({cartCount})</h2>
              <button
                className="close-button"
                onClick={() => setCartOpen(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-message">
                Your bag is currently empty.
              </p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.key}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>Size: {item.size}</p>
                        <p>Colour: {item.color}</p>
                        <strong>{money(item.price)}</strong>

                        <div className="quantity-controls">
                          <button
                            onClick={() => changeQuantity(item.key, -1)}
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => changeQuantity(item.key, 1)}
                          >
                            +
                          </button>

                          <button
                            className="remove-button"
                            onClick={() => removeItem(item.key)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <h3>TOTAL</h3>
                  <h3>{money(cartTotal)}</h3>
                </div>

                <button
                className="add-button checkout-button"
                onClick={() => {
                 setCartOpen(false);
                  setCheckoutOpen(true);
                  }}
                 >
                 PROCEED TO CHECKOUT
                 </button>
              </>
            )}
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="product-modal checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setCheckoutOpen(false)}
            >
              ×
            </button>

            <h2>DELIVERY DETAILS</h2>
            <p>Please enter your information to continue.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Your delivery details have been received!");
              }}
            >
              <input
                type="text"
                placeholder="Full Name"
                value={customer.fullName}
                onChange={(e) =>
                  setCustomer({ ...customer, fullName: e.target.value })
                }
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({ ...customer, phone: e.target.value })
                }
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="State"
                value={customer.state}
                onChange={(e) =>
                  setCustomer({ ...customer, state: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="City"
                value={customer.city}
                onChange={(e) =>
                  setCustomer({ ...customer, city: e.target.value })
                }
                required
              />

              <textarea
                placeholder="Full Delivery Address"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
                required
              />

              <button type="submit" className="add-button checkout-button">
                CONTINUE
              </button>
            </form>
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="product-modal checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setCheckoutOpen(false)}
            >
              ×
            </button>

            <h2>DELIVERY DETAILS</h2>
            <p>Please enter your information to continue.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Your delivery details have been received!");
              }}
            >
              <input
                type="text"
                placeholder="Full Name"
                value={customer.fullName}
                onChange={(e) =>
                  setCustomer({ ...customer, fullName: e.target.value })
                }
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({ ...customer, phone: e.target.value })
                }
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="State"
                value={customer.state}
                onChange={(e) =>
                  setCustomer({ ...customer, state: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="City"
                value={customer.city}
                onChange={(e) =>
                  setCustomer({ ...customer, city: e.target.value })
                }
                required
              />

              <textarea
                placeholder="Full Delivery Address"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
                required
              />

              <button type="submit" className="add-button checkout-button">
                CONTINUE
              </button>
            </form>
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="product-modal checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setCheckoutOpen(false)}
            >
              ×
            </button>

            <h2>DELIVERY DETAILS</h2>
            <p>Please enter your information to continue.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Your delivery details have been received!");
              }}
            >
              <input
                type="text"
                placeholder="Full Name"
                value={customer.fullName}
                onChange={(e) =>
                  setCustomer({ ...customer, fullName: e.target.value })
                }
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({ ...customer, phone: e.target.value })
                }
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="State"
                value={customer.state}
                onChange={(e) =>
                  setCustomer({ ...customer, state: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="City"
                value={customer.city}
                onChange={(e) =>
                  setCustomer({ ...customer, city: e.target.value })
                }
                required
              />

              <textarea
                placeholder="Full Delivery Address"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
                required
              />

              <button type="submit" className="add-button checkout-button">
                CONTINUE
              </button>
            </form>
          </div>
        </div>
      )}


      {checkoutOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="product-modal checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setCheckoutOpen(false)}
            >
              ×
            </button>

            <h2>DELIVERY DETAILS</h2>
            <p>Please enter your information to continue.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Your delivery details have been received!");
              }}
            >
              <input
                type="text"
                placeholder="Full Name"
                value={customer.fullName}
                onChange={(e) =>
                  setCustomer({ ...customer, fullName: e.target.value })
                }
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({ ...customer, phone: e.target.value })
                }
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="State"
                value={customer.state}
                onChange={(e) =>
                  setCustomer({ ...customer, state: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="City"
                value={customer.city}
                onChange={(e) =>
                  setCustomer({ ...customer, city: e.target.value })
                }
                required
              />

              <textarea
                placeholder="Full Delivery Address"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
                required
              />

              <button type="submit" className="add-button checkout-button">
                CONTINUE
              </button>
            </form>
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="product-modal checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setCheckoutOpen(false)}
            >
              ×
            </button>

            <h2>DELIVERY DETAILS</h2>
            <p>Please enter your information to continue.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Your delivery details have been received!");
              }}
            >
              <input
                type="text"
                placeholder="Full Name"
                value={customer.fullName}
                onChange={(e) =>
                  setCustomer({ ...customer, fullName: e.target.value })
                }
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({ ...customer, phone: e.target.value })
                }
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="State"
                value={customer.state}
                onChange={(e) =>
                  setCustomer({ ...customer, state: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="City"
                value={customer.city}
                onChange={(e) =>
                  setCustomer({ ...customer, city: e.target.value })
                }
                required
              />

              <textarea
                placeholder="Full Delivery Address"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
                required
              />

              <button type="submit" className="add-button checkout-button">
                CONTINUE
              </button>
            </form>
          </div>
        </div>
      )}
      {checkoutOpen && (
  <div className="modal-backdrop">
    <div className="product-modal checkout-modal">
      <button
        className="close-button"
        onClick={() => setCheckoutOpen(false)}
      >
        ×
      </button>

      <h2>DELIVERY DETAILS</h2>
      <p>Please enter your information to continue.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Your delivery details have been received!");
        }}
      >
        <input
          type="text"
          placeholder="Full Name"
          value={customer.fullName}
          onChange={(e) =>
            setCustomer({ ...customer, fullName: e.target.value })
          }
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={customer.phone}
          onChange={(e) =>
            setCustomer({ ...customer, phone: e.target.value })
          }
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={customer.email}
          onChange={(e) =>
            setCustomer({ ...customer, email: e.target.value })
          }
          required
        />

        <input
          type="text"
          placeholder="State"
          value={customer.state}
          onChange={(e) =>
            setCustomer({ ...customer, state: e.target.value })
          }
          required
        />

        <input
          type="text"
          placeholder="City"
          value={customer.city}
          onChange={(e) =>
            setCustomer({ ...customer, city: e.target.value })
          }
          required
        />

        <textarea
          placeholder="Full Delivery Address"
          value={customer.address}
          onChange={(e) =>
            setCustomer({ ...customer, address: e.target.value })
          }
          required
        />

        <button type="submit" className="add-button checkout-button">
          CONTINUE
        </button>
      </form>
    </div>


    </div>

  
     )}
  
    </div>
  );
}

export default App;

