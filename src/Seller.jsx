
import { useState, useEffect } from "react";
import "./Seller.css";

function Seller() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
const [loginPassword, setLoginPassword] = useState("");
const [loginMessage, setLoginMessage] = useState("");
    const [logoFile, setLogoFile] = useState(null);
    const [productImage, setProductImage] = useState(null);
    const [myProducts, setMyProducts] = useState([]);
    const [editingProductId, setEditingProductId] = useState(null);
    const [showRegistration, setShowRegistration] = useState(false);
    const [editProduct, setEditProduct] = useState({
  name: "",
  category: "",
  price: "",
  description: "",
  sizes: "",
  colours: ""
});
    const [sellerEmail, setSellerEmail] = useState("");
const [newProduct, setNewProduct] = useState({
  brandEmail: "",
  name: "",
  category: "",
  price: "",
  description: "",
  sizes: "",
  colours: ""
});
 const [brand, setBrand] = useState({
  brandName: "",
  ownerName: "",
  email: "",
  password: "",
  phone: "",
  category: "",
  businessAddress: "",
  instagram: "",
  website: "",
  cacNumber: "",
  description: ""
});

useEffect(() => {
  const savedProducts = JSON.parse(
    localStorage.getItem("LAGOONProducts") || "[]"
  );

  const sellerProducts = savedProducts.filter(
  (product) =>
    product.brandEmail?.toLowerCase() === sellerEmail.trim().toLowerCase()
);

setMyProducts(sellerProducts);
}, [sellerEmail]);
function handleEditProduct(product) {
  setEditingProductId(product.id);

  setEditProduct({
    name: product.name,
    category: product.category,
    price: product.price,
    description: product.description,
    sizes: product.sizes || "",
    colours: product.colours || ""
  });
}
function handleUpdateProduct() {
  const savedProducts = JSON.parse(
    localStorage.getItem("LAGOONProducts") || "[]"
  );

  const updatedProducts = savedProducts.map((product) =>
    product.id === editingProductId
      ? { ...product, ...editProduct }
      : product
  );

  localStorage.setItem(
    "LAGOONProducts",
    JSON.stringify(updatedProducts)
  );

  setMyProducts(
    updatedProducts.filter(
      (product) =>
        product.brandEmail?.toLowerCase() ===
        sellerEmail.trim().toLowerCase()
    )
  );

  setEditingProductId(null);
  alert("Product updated successfully!");
}
function handleDeleteProduct(productId) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  const savedProducts = JSON.parse(
    localStorage.getItem("LAGOONProducts") || "[]"
  );

  const updatedProducts = savedProducts.filter(
    (product) => product.id !== productId
  );

  localStorage.setItem(
    "LAGOONProducts",
    JSON.stringify(updatedProducts)
  );

  setMyProducts((currentProducts) =>
    currentProducts.filter((product) => product.id !== productId)
  );
}
  function handleChange(e) {
    setBrand({
      ...brand,
      [e.target.name]: e.target.value
    });
  }

  function handleProductChange(e) {
  setNewProduct({
    ...newProduct,
    [e.target.name]: e.target.value
  });
}
function handleProductImageChange(e) {
  setProductImage(e.target.files[0] || null);
}
function handleProductSubmit(e) {
  e.preventDefault();

  const sellers = JSON.parse(
    localStorage.getItem("LAGOONSellers") || "[]"
  );

  const approvedSeller = sellers.find(
    (seller) =>
      seller.email.toLowerCase() === newProduct.brandEmail.toLowerCase() &&
      seller.status === "Approved"
  );

  if (!approvedSeller) {
    alert("Your brand must be approved before uploading products.");
    return;
  }

  function saveProduct(imageData = "") {
    const product = {
      ...newProduct,
      id: Date.now(),
      brandName: approvedSeller.brandName,
      image: imageData,
      createdAt: new Date().toISOString()
    };

    const existingProducts = JSON.parse(
      localStorage.getItem("LAGOONProducts") || "[]"
    );

    existingProducts.push(product);

    localStorage.setItem(
      "LAGOONProducts",
      JSON.stringify(existingProducts)
    );

    alert("Your product has been uploaded successfully!");

    setShowRegistration(false);
setLoginMessage("Registration received! Please wait for admin approval.");

    setNewProduct({
      brandEmail: "",
      name: "",
      category: "",
      price: "",
      description: "",
      sizes: "",
      colours: ""
    });

    setProductImage(null);
  }

  if (productImage) {
    const reader = new FileReader();

    reader.onload = () => saveProduct(reader.result);
    reader.readAsDataURL(productImage);
  } else {
    saveProduct();
  }
}

 function handleSubmit(e) {
  e.preventDefault();

  const existingRegistrations = JSON.parse(
  localStorage.getItem("LAGOONSellers") || "[]"
);

const emailExists = existingRegistrations.some(
  (seller) =>
    seller.email.toLowerCase() === brand.email.trim().toLowerCase()
);

if (emailExists) {
  alert("This email is already registered. Please sign in instead.");
  return;
}

const brandNameExists = existingRegistrations.some(
  (seller) =>
    seller.brandName?.trim().toLowerCase() ===
    brand.brandName.trim().toLowerCase()
);

if (brandNameExists) {
  alert("This brand name is already registered.");
  return;
}

  function saveRegistration(logoData = "") {
    const newRegistration = {
      ...brand,
      logoName: logoFile ? logoFile.name : "",
      logoData: logoData,
      submittedAt: new Date().toISOString()
    };

    const existingRegistrations = JSON.parse(
      localStorage.getItem("LAGOONSellers") || "[]"
    );

    existingRegistrations.push(newRegistration);

    localStorage.setItem(
      "LAGOONSellers",
      JSON.stringify(existingRegistrations)
    );

    alert("Your brand registration has been received!");
  }

  if (logoFile) {
    const reader = new FileReader();

    reader.onload = () => {
      saveRegistration(reader.result);
    };

    reader.readAsDataURL(logoFile);
  } else {
    saveRegistration();
  }
}
function handleSellerLogin(e) {
  e.preventDefault();

  const sellers = JSON.parse(
    localStorage.getItem("LAGOONSellers") || "[]"
  );

  const seller = sellers.find(
    (item) =>
      item.email?.toLowerCase() === loginEmail.trim().toLowerCase() &&
      item.password === loginPassword
  );

  if (!seller) {
    setLoginMessage("Incorrect email or password.");
    return;
  }

  if (seller.status !== "Approved") {
    setLoginMessage("Your brand is awaiting approval.");
    return;
  }

 setSellerEmail(seller.email);

setNewProduct({
  ...newProduct,
  brandEmail: seller.email
});

setLoginMessage("");
setShowDashboard(true);
}
if (!showDashboard && !showRegistration) {
  return (
    <div className="seller-login-page">
      <div className="seller-login-top">
        <h2>LAGOON<span>.</span></h2>
      </div>

      <div className="seller-login-card">
        <p className="seller-login-small">THE LAGOON SELLER PORTAL</p>
        <h1>Welcome Back.</h1>
        <p>Sign in to manage your fashion brand.</p>

        <form onSubmit={handleSellerLogin}>
          <label>Email Address</label>
          <input
            type="email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          {loginMessage && (
            <p className="seller-login-message">{loginMessage}</p>
          )}

          <button type="submit">SIGN IN</button>
        </form>

        <p className="seller-login-signup">
          New to LAGOON?{" "}
          <button
            type="button"
            onClick={() => setShowRegistration(true)}
          >
            Create an account
          </button>
        </p>

        <a href="/">BACK TO SHOP</a>
      </div>
    </div>
   );
}
  return (
    
    <div className="seller-page">
      <header className="seller-header">
        <h2>LAGOON<span>.</span></h2>
        <a href="/">BACK TO SHOP</a>
      </header>

      {showRegistration && (
  <main className="seller-container">
        <div className="seller-intro">
          <p>JOIN THE MARKETPLACE</p>
          <h1>SELL YOUR BRAND ON LAGOON.</h1>
          <span>
            Bring your fashion brand to a wider audience.
            Register your brand to get started.
          </span>
        </div>

        <form className="seller-form" onSubmit={handleSubmit}>
          <h2>Brand Registration</h2>
          <p>Tell us about your fashion business.</p>
          <label>Brand Logo</label>

<input
  type="file"
  accept="image/png,image/jpeg,image/webp"
  onChange={(e) =>
    setLogoFile(e.target.files[0] || null)
  }
/>

{logoFile && (
  <p className="logo-selected">
    Selected logo: {logoFile.name}
  </p>
  
)}

          <label>Brand Name</label>
          <input
            name="brandName"
            value={brand.brandName}
            onChange={handleChange}
            placeholder="Enter your brand name"
            required
          />

          <label>Owner's Full Name</label>
          <input
            name="ownerName"
            value={brand.ownerName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={brand.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
          <label>Create Password</label>
<input
  type="password"
  name="password"
  value={brand.password}
  onChange={handleChange}
  placeholder="Create a password"
  minLength="8"
  required
/>

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={brand.phone}
            onChange={handleChange}
            placeholder="e.g. 08012345678"
            required
          />

          <label>Brand Category</label>
          <select
            name="category"
            value={brand.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            <option value="Clothing">Clothing</option>
            <option value="Shoes">Shoes</option>
            <option value="Bags">Bags</option>
            <option value="Accessories">Accessories</option>
            <option value="Other">Other</option>
                    </select>

          <label>Business Address</label>
          <input
            name="businessAddress"
            value={brand.businessAddress}
            onChange={handleChange}
            placeholder="Enter your business address"
          />

          <label>Instagram Handle</label>
          <input
            name="instagram"
            value={brand.instagram}
            onChange={handleChange}
            placeholder="@yourbrand"
          />

          <label>Website (if available)</label>
          <input
            type="url"
            name="website"
            value={brand.website}
            onChange={handleChange}
            placeholder="https://yourbrand.com"
          />

          <label>CAC Registration Number (if available)</label>
          <input
            name="cacNumber"
            value={brand.cacNumber}
            onChange={handleChange}
            placeholder="Enter your CAC number"
          />
<label>About Your Brand</label>
<textarea
  name="description"
  value={brand.description}
  onChange={handleChange}
  placeholder="Tell customers about your brand"
  rows="4"
  required
/>

<button type="submit">
            SUBMIT REGISTRATION
          </button>
               </form>
               <p className="seller-login-signup">
  Already have an account?{" "}
  <button
    type="button"
    onClick={() => setShowRegistration(false)}
  >
    Sign in
  </button>
</p>
       </main>
)}
{showDashboard && (
  <>
    <div className="seller-dashboard-header">
      <div>
        <p>LAGOON SELLER PORTAL</p>
        <h1>Welcome Back, {brand.brandName || "Seller"}.</h1>
        <span>Manage your brand and products in one place.</span>
      </div>

      <button
        onClick={() => {
          setShowDashboard(false);
          setSellerEmail("");
          setLoginEmail("");
          setLoginPassword("");
        }}
      >
        LOG OUT
      </button>
    </div>

    <div className="seller-dashboard-sections">
<section className="product-upload-section">
  <h2>UPLOAD A PRODUCT</h2>
  <p>List a new product under your approved brand.</p>

  <form onSubmit={handleProductSubmit}>

    <label>Registered Brand Email</label>
    <input
      type="email"
      name="brandEmail"
      value={sellerEmail}
      readOnly
     onChange={(e) => {
  setSellerEmail(e.target.value);
  setNewProduct({
    ...newProduct,
    brandEmail: e.target.value
  });
}}
      placeholder="Enter your registered brand email"
      required
    />

    <label>Product Name</label>
    <input
      name="name"
      value={newProduct.name}
      onChange={handleProductChange}
      placeholder="Enter product name"
      required
    />

    <label>Product Category</label>
    <select
      name="category"
      value={newProduct.category}
      onChange={handleProductChange}
      required
    >
      <option value="">Select category</option>
      <option value="Clothing">Clothing</option>
      <option value="Shoes">Shoes</option>
      <option value="Bags">Bags</option>
      <option value="Accessories">Accessories</option>
    </select>

    <label>Price (₦)</label>
    <input
      type="number"
      name="price"
      value={newProduct.price}
      onChange={handleProductChange}
      placeholder="Enter price"
      min="1"
      required
    />

    <label>Product Description</label>
    <textarea
      name="description"
      value={newProduct.description}
      onChange={handleProductChange}
      placeholder="Describe your product"
      required
    />

    <label>Available Sizes</label>
    <input
      name="sizes"
      value={newProduct.sizes}
      onChange={handleProductChange}
      placeholder="e.g. S, M, L, XL"
      required
    />

    <label>Available Colours</label>
    <input
      name="colours"
      value={newProduct.colours}
      onChange={handleProductChange}
      placeholder="e.g. Black, White, Blue"
      required
    />

    <label>Product Image</label>
    <input
      type="file"
      accept="image/png,image/jpeg,image/webp"
      onChange={handleProductImageChange}
      required
    />

    <button type="submit">
      UPLOAD PRODUCT
    </button>

  </form>
</section>
<section className="my-products-section">
  <h2>MY UPLOADED PRODUCTS</h2>
  <p>Manage the products listed under your brand.</p>

  {myProducts.length === 0 ? (
    <p>You have not uploaded any products yet.</p>
  ) : (
    <div className="my-products-grid">
      {myProducts.map((product) => (
        <div className="my-product-card" key={product.id}>
          <img src={product.image} alt={product.name} />

          <h3>{product.name}</h3>
          <p>{product.category}</p>
          <strong>₦{Number(product.price).toLocaleString()}</strong>
          <div className="product-management-buttons">
            <button
  type="button"
  className="edit-product-btn"
  onClick={() => handleEditProduct(product)}
>
  EDIT
</button>
  <button
    type="button"
    className="delete-product-btn"
    onClick={() => handleDeleteProduct(product.id)}
  >
    DELETE
  </button>
</div>
{editingProductId === product.id && (
  <div className="edit-product-form">
    <h4>EDIT PRODUCT</h4>

    <input
      value={editProduct.name}
      onChange={(e) =>
        setEditProduct({ ...editProduct, name: e.target.value })
      }
      placeholder="Product name"
    />

    <input
      value={editProduct.category}
      onChange={(e) =>
        setEditProduct({ ...editProduct, category: e.target.value })
      }
      placeholder="Category"
    />

    <input
      type="number"
      value={editProduct.price}
      onChange={(e) =>
        setEditProduct({ ...editProduct, price: e.target.value })
      }
      placeholder="Price"
    />

    <textarea
      value={editProduct.description}
      onChange={(e) =>
        setEditProduct({ ...editProduct, description: e.target.value })
      }
      placeholder="Product description"
    />

    <input
      value={editProduct.sizes}
      onChange={(e) =>
        setEditProduct({ ...editProduct, sizes: e.target.value })
      }
      placeholder="Sizes"
    />

    <input
      value={editProduct.colours}
      onChange={(e) =>
        setEditProduct({ ...editProduct, colours: e.target.value })
      }
      placeholder="Colours"
    />

    <button type="button" onClick={handleUpdateProduct}>
      SAVE CHANGES
    </button>

    <button
      type="button"
      onClick={() => setEditingProductId(null)}
    >
      CANCEL
    </button>
  </div>
)}
        </div>
      ))}
    </div>
  )}
</section>
</div>
  </>
)}
    </div>
  );
}

export default Seller;
