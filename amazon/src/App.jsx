import {
  useEffect,
  useState,
  useRef,
} from "react";
import "./App.css";

function App() {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [cart, setCart] =
    useState([]);

  const [showCart, setShowCart] =
    useState(false);

  const electronicsRef =
    useRef(null);

  const menRef = useRef(null);

  const womenRef =
    useRef(null);

  const jewelleryRef =
    useRef(null);

  useEffect(() => {
    fetch(
      "https://fakestoreapi.com/products"
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const savedCart =
      JSON.parse(
        localStorage.getItem(
          "amazonCart"
        )
      ) || [];

    setCart(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "amazonCart",
      JSON.stringify(cart)
    );
  }, [cart]);

  const addToCart = (
    product
  ) => {
    const existing =
      cart.find(
        (item) =>
          item.id === product.id
      );

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity +
                  1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }

    setShowCart(true);
  };

  const increaseQty = (
    id
  ) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity +
                1,
            }
          : item
      )
    );
  };

  const decreaseQty = (
    id
  ) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity -
                  1,
              }
            : item
        )
        .filter(
          (item) =>
            item.quantity > 0
        )
    );
  };

  const filteredProducts =
    products.filter(
      (product) => {
        const query =
          search.toLowerCase();

        return (
          product.title
            .toLowerCase()
            .includes(query) ||
          product.category
            .toLowerCase()
            .includes(query)
        );
      }
    );

  const electronics =
    filteredProducts.filter(
      (item) =>
        item.category ===
        "electronics"
    );

  const mens =
    filteredProducts.filter(
      (item) =>
        item.category ===
        "men's clothing"
    );

  const womens =
    filteredProducts.filter(
      (item) =>
        item.category ===
        "women's clothing"
    );

  const jewellery =
    filteredProducts.filter(
      (item) =>
        item.category ===
        "jewelery"
    );

  const totalItems =
    cart.reduce(
      (
        total,
        item
      ) =>
        total +
        item.quantity,
      0
    );

  const totalPrice =
    cart.reduce(
      (
        total,
        item
      ) =>
        total +
        item.price *
          item.quantity,
      0
    );

  return (
    <>
      <header className="navbar">
        <img
          className="amazonLogo"
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          alt="Amazon"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior:
                "smooth",
            });

            setSearch("");
          }}
        />

        <div className="locationBox">
          <span>📍</span>

          <div>
            <small>
              Deliver to
            </small>

            <p>
              Ghaziabad
              201001
            </p>
          </div>
        </div>

        <input
          type="text"
          placeholder="Search Amazon"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <button className="searchBtn">
          🔍
        </button>

        <div
          className="cartBtn"
          onClick={() =>
            setShowCart(true)
          }
        >
          🛒 {totalItems}
        </div>
      </header>

      <div className="menuBar">
        <span
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior:
                "smooth",
            })
          }
        >
          Home
        </span>

        <span
          onClick={() =>
            electronicsRef.current?.scrollIntoView(
              {
                behavior:
                  "smooth",
              }
            )
          }
        >
          Electronics
        </span>

        <span
          onClick={() =>
            menRef.current?.scrollIntoView(
              {
                behavior:
                  "smooth",
              }
            )
          }
        >
          Men's Wear
        </span>

        <span
          onClick={() =>
            womenRef.current?.scrollIntoView(
              {
                behavior:
                  "smooth",
              }
            )
          }
        >
          Women's Wear
        </span>

        <span
          onClick={() =>
            jewelleryRef.current?.scrollIntoView(
              {
                behavior:
                  "smooth",
              }
            )
          }
        >
          Jewellery
        </span>

        <span
          onClick={() =>
            setShowCart(true)
          }
        >
          Cart
        </span>
      </div>

      <section className="hero">
        <div className="heroOverlay">
          <h1>
            Welcome to Amazon
          </h1>

          <p>
            Discover
            Electronics,
            Fashion &
            Jewellery
          </p>
        </div>
      </section>

      <section className="dealGrid">
        <div className="dealCard">
          <h3>
            Electronics &
            Gadgets
          </h3>
        </div>

        <div className="dealCard">
          <h3>
            Men's Fashion
          </h3>
        </div>

        <div className="dealCard">
          <h3>
            Women's Fashion
          </h3>
        </div>

        <div className="dealCard">
          <h3>
            Jewellery
          </h3>
        </div>
      </section>
           {loading ? (
        <h2
          style={{
            textAlign: "center",
            padding: "50px",
          }}
        >
          Loading Products...
        </h2>
      ) : filteredProducts.length ===
        0 ? (
        <h2
          style={{
            textAlign: "center",
            padding: "50px",
          }}
        >
          No Products Found
        </h2>
      ) : (
        <>
          <section
            className="categorySection"
            ref={electronicsRef}
          >
            <h2>
              Electronics
            </h2>

            <div className="products">
              {electronics.map(
                (product) => (
                  <div
                    className="productCard"
                    key={
                      product.id
                    }
                  >
                    <img
                      src={
                        product.image
                      }
                      alt={
                        product.title
                      }
                      className="productImage"
                      onClick={() =>
                        addToCart(
                          product
                        )
                      }
                    />

                    <h4>
                      {
                        product.title
                      }
                    </h4>

                    <p className="price">
                      ₹
                      {Math.round(
                        product.price *
                          85
                      )}
                    </p>

                    <button
                      className="addBtn"
                      onClick={() =>
                        addToCart(
                          product
                        )
                      }
                    >
                      Add To Cart
                    </button>
                  </div>
                )
              )}
            </div>
          </section>

          <section
            className="categorySection"
            ref={menRef}
          >
            <h2>
              Men's Fashion
            </h2>

            <div className="products">
              {mens.map(
                (product) => (
                  <div
                    className="productCard"
                    key={
                      product.id
                    }
                  >
                    <img
                      src={
                        product.image
                      }
                      alt={
                        product.title
                      }
                      className="productImage"
                      onClick={() =>
                        addToCart(
                          product
                        )
                      }
                    />

                    <h4>
                      {
                        product.title
                      }
                    </h4>

                    <p className="price">
                      ₹
                      {Math.round(
                        product.price *
                          85
                      )}
                    </p>

                    <button
                      className="addBtn"
                      onClick={() =>
                        addToCart(
                          product
                        )
                      }
                    >
                      Add To Cart
                    </button>
                  </div>
                )
              )}
            </div>
          </section>

          <section
            className="categorySection"
            ref={womenRef}
          >
            <h2>
              Women's Fashion
            </h2>

            <div className="products">
              {womens.map(
                (product) => (
                  <div
                    className="productCard"
                    key={
                      product.id
                    }
                  >
                    <img
                      src={
                        product.image
                      }
                      alt={
                        product.title
                      }
                      className="productImage"
                      onClick={() =>
                        addToCart(
                          product
                        )
                      }
                    />

                    <h4>
                      {
                        product.title
                      }
                    </h4>

                    <p className="price">
                      ₹
                      {Math.round(
                        product.price *
                          85
                      )}
                    </p>

                    <button
                      className="addBtn"
                      onClick={() =>
                        addToCart(
                          product
                        )
                      }
                    >
                      Add To Cart
                    </button>
                  </div>
                )
              )}
            </div>
          </section>

          <section
            className="categorySection"
            ref={jewelleryRef}
          >
            <h2>
              Jewellery
            </h2>

            <div className="products">
              {jewellery.map(
                (product) => (
                  <div
                    className="productCard"
                    key={
                      product.id
                    }
                  >
                    <img
                      src={
                        product.image
                      }
                      alt={
                        product.title
                      }
                      className="productImage"
                      onClick={() =>
                        addToCart(
                          product
                        )
                      }
                    />

                    <h4>
                      {
                        product.title
                      }
                    </h4>

                    <p className="price">
                      ₹
                      {Math.round(
                        product.price *
                          85
                      )}
                    </p>

                    <button
                      className="addBtn"
                      onClick={() =>
                        addToCart(
                          product
                        )
                      }
                    >
                      Add To Cart
                    </button>
                  </div>
                )
              )}
            </div>
          </section>
        </>
      )}
             {showCart && (
        <div className="cartSidebar">
          <button
            className="closeBtn"
            onClick={() =>
              setShowCart(false)
            }
          >
            ← Continue Shopping
          </button>

          <h2>
            Shopping Cart (
            {totalItems})
          </h2>

          {cart.length === 0 ? (
            <p
              style={{
                marginTop: "20px",
              }}
            >
              Your Cart Is Empty
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  className="cartItem"
                  key={item.id}
                >
                  <div>
                    <strong>
                      {item.title.slice(
                        0,
                        25
                      )}
                    </strong>

                    <p>
                      ₹
                      {Math.round(
                        item.price *
                          85
                      )}
                    </p>
                  </div>

                  <div className="qty">
                    <button
                      onClick={() =>
                        decreaseQty(
                          item.id
                        )
                      }
                    >
                      -
                    </button>

                    <span>
                      {
                        item.quantity
                      }
                    </span>

                    <button
                      onClick={() =>
                        increaseQty(
                          item.id
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}

              <h3
                style={{
                  marginTop:
                    "25px",
                }}
              >
                Total: ₹
                {Math.round(
                  totalPrice *
                    85
                )}
              </h3>

              <button className="checkoutBtn">
                Proceed To Checkout
              </button>
            </>
          )}
        </div>
      )}

      <footer>
        <div
          className="backToTop"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior:
                "smooth",
            })
          }
        >
          Back to top
        </div>

        <div className="footerLinks">
          <div>
            <h4>
              Get to Know Us
            </h4>

            <p>
              About Amazon
            </p>

            <p>
              Careers
            </p>

            <p>Blog</p>

            <p>
              Investor
              Relations
            </p>
          </div>

          <div>
            <h4>
              Connect with
              Us
            </h4>

            <p>
              Facebook
            </p>

            <p>
              Instagram
            </p>

            <p>
              Twitter
            </p>
          </div>

          <div>
            <h4>
              Make Money
              with Us
            </h4>

            <p>
              Sell on
              Amazon
            </p>

            <p>
              Become an
              Affiliate
            </p>

            <p>
              Advertise
              Your
              Products
            </p>
          </div>

          <div>
            <h4>
              Let Us Help
              You
            </h4>

            <p>
              Your Account
            </p>

            <p>Your Orders</p>

            <p>Returns</p>

            <p>Help</p>
          </div>
        </div>

        <div className="copyright">
          © 2026 Amazon Clone.
          All Rights
          Reserved.
        </div>
      </footer>
    </>
  );
}

export default App;