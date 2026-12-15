
import { useState, useEffect } from "react";
import "./Admin.css";

function Admin() {
  const [sellers, setSellers] = useState([]);
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [selectedSeller, setSelectedSeller] = useState(null);
  <button
  className={filter === "Suspended" ? "active" : ""}
  onClick={() => setFilter("Suspended")}
>
  SUSPENDED
</button>



  useEffect(() => {
    function loadSellers() {
      const savedSellers = JSON.parse(
        localStorage.getItem("LAGOONSellers") || "[]"
      );

      setSellers(savedSellers);
    }

    loadSellers();

    window.addEventListener("storage", loadSellers);
    window.addEventListener("focus", loadSellers);

    return () => {
      window.removeEventListener("storage", loadSellers);
      window.removeEventListener("focus", loadSellers);
    };
  }, []);

  function updateSellerStatus(index, newStatus) {
    const updatedSellers = [...sellers];

    updatedSellers[index] = {
      ...updatedSellers[index],
      status: newStatus
    };

    setSellers(updatedSellers);

    localStorage.setItem(
      "LAGOONSellers",
      JSON.stringify(updatedSellers)
    );
  }
  function toggleFeaturedSeller(index) {
  const updatedSellers = [...sellers];

  updatedSellers[index] = {
    ...updatedSellers[index],
    featured: !updatedSellers[index].featured
  };

  setSellers(updatedSellers);

  localStorage.setItem(
    "LAGOONSellers",
    JSON.stringify(updatedSellers)
  );
}

  const filteredSellers = sellers.filter((seller) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" &&
        (!seller.status || seller.status === "Pending")) ||
      seller.status === filter;

    const matchesSearch =
      (seller.brandName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (seller.ownerName || "").toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="admin-dashboard">
      <h1>LAGOON ADMIN</h1>
      <p>Manage your marketplace</p>

      <div className="admin-stats">
        <div className="admin-stat">
          <h3>Total Sellers</h3>
          <p>{sellers.length}</p>
        </div>

        <div className="admin-stat">
          <h3>Approved Sellers</h3>
          <p>
            {sellers.filter(seller => seller.status === "Approved").length}
          </p>
        </div>

        <div className="admin-stat">
          <h3>Pending Sellers</h3>
          <p>
            {sellers.filter(seller => !seller.status || seller.status === "Pending").length}
          </p>
        </div>

        <div className="admin-stat">
          <h3>Rejected Sellers</h3>
          <p>
            {sellers.filter(seller => seller.status === "Rejected").length}
          </p>
        </div>
      </div>

      <h2>Seller Registrations</h2>

      <input
        type="text"
        placeholder="Search by brand name or owner's name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="seller-search"
      />

      <div className="seller-filters">
        <button
          className={filter === "All" ? "active" : ""}
          onClick={() => setFilter("All")}
        >
          ALL SELLERS
        </button>

        <button
          className={filter === "Pending" ? "active" : ""}
          onClick={() => setFilter("Pending")}
        >
          PENDING
        </button>

        <button
          className={filter === "Approved" ? "active" : ""}
          onClick={() => setFilter("Approved")}
        >
          APPROVED
        </button>

        <button
          className={filter === "Rejected" ? "active" : ""}
          onClick={() => setFilter("Rejected")}
        >
          REJECTED
        </button>
      </div>

      <div className="seller-list">
        {sellers.length === 0 ? (
          <p>No seller registrations yet.</p>
        ) : filteredSellers.length === 0 ? (
          <p className="no-sellers">
            No sellers found. Try another search or filter.
          </p>
        ) : (
          filteredSellers.map((seller, index) => (
            <div className="seller-card" key={index}>
              <p>
                <strong>Status:</strong>{" "}
                <span className={`status-badge ${(seller.status || "Pending").toLowerCase()}`}>
                  {seller.status || "Pending"}
                </span>
              </p>

              {seller.logoData && (
                <img
                  src={seller.logoData}
                  alt={`${seller.brandName} logo`}
                  className="seller-logo"
                  onClick={() => setSelectedLogo(seller.logoData)}
                  style={{ cursor: "pointer" }}
                />
              )}

              <h3>{seller.brandName}</h3>

              <p>
                <strong>Registration Date:</strong>{" "}
                {seller.submittedAt
                  ? new Date(seller.submittedAt).toLocaleDateString()
                  : "Not available"}
              </p>

              <p><strong>Owner:</strong> {seller.ownerName}</p>
              <p><strong>Email:</strong> {seller.email}</p>
              <p><strong>Phone:</strong> {seller.phone}</p>
              <p><strong>Category:</strong> {seller.category}</p>
              <p><strong>Address:</strong> {seller.businessAddress}</p>
              <p><strong>Instagram:</strong> {seller.instagram}</p>
              <p><strong>Website:</strong> {seller.website}</p>
              <p><strong>CAC Number:</strong> {seller.cacNumber}</p>
              <p><strong>About:</strong> {seller.description}</p>

              <button
                className="view-details-btn"
                 onClick={() => setSelectedSeller(seller)}
                 >
                    VIEW DETAILS
             </button>

              <div className="seller-actions">
                <button
                  className="approve-btn"
                  onClick={() => updateSellerStatus(sellers.indexOf(seller), "Approved")}
                >
                  APPROVE
                </button>

                <button
                  className="reject-btn"
                  onClick={() => updateSellerStatus(sellers.indexOf(seller), "Rejected")}
                >
                  REJECT
                </button>
              </div>
              {seller.status === "Approved" && (
  <button
   className="suspend-btn"
    onClick={() =>
      updateSellerStatus(sellers.indexOf(seller), "Suspended")
    }
  >
    SUSPEND
  </button>
)}

{seller.status === "Suspended" && (
  <button
   className="restore-btn"
    onClick={() =>
      updateSellerStatus(sellers.indexOf(seller), "Approved")
    }
  >
    RESTORE SELLER
  </button>
)}
{seller.status === "Approved" && (
  <button
    className="feature-btn"
    onClick={() =>
      toggleFeaturedSeller(sellers.indexOf(seller))
    }
  >
    {seller.featured ? "REMOVE FEATURE" : "FEATURE BRAND"}
  </button>
)}
            </div>
          ))
        )}
        
      </div>

      {selectedLogo && (
        <div
          className="logo-modal"
          onClick={() => setSelectedLogo(null)}
        >
          <div
            className="logo-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="logo-modal-close"
              onClick={() => setSelectedLogo(null)}
            >
              ×
            </button>

            <img src={selectedLogo} alt="Brand logo preview" />
          </div>
        </div>
      )}

      {selectedSeller && (
  <div className="seller-details-modal">
    <div className="seller-details-content">
      <button
        className="seller-details-close"
        onClick={() => setSelectedSeller(null)}
      >
        ×
      </button>

      {selectedSeller.logoData && (
  <img
    src={selectedSeller.logoData}
    alt={`${selectedSeller.brandName} logo`}
    className="details-brand-logo"
  />
)}

<h2>{selectedSeller.brandName}</h2>

<p>
  <strong>Application Status:</strong>{" "}
  <span className={`status-badge ${(selectedSeller.status || "Pending").toLowerCase()}`}>
    {selectedSeller.status || "Pending"}
  </span>
</p>

      <p><strong>Owner:</strong> {selectedSeller.ownerName}</p>
      <p><strong>Email:</strong> {selectedSeller.email}</p>
      <p><strong>Phone:</strong> {selectedSeller.phone}</p>
      <p><strong>Category:</strong> {selectedSeller.category}</p>
      <p><strong>Address:</strong> {selectedSeller.businessAddress}</p>
      <p><strong>Instagram:</strong> {selectedSeller.instagram}</p>
      <p><strong>Website:</strong> {selectedSeller.website}</p>
      <p><strong>CAC Number:</strong> {selectedSeller.cacNumber}</p>
      <p><strong>About:</strong> {selectedSeller.description}</p>
      <div className="seller-actions">
  <button
    className="approve-btn"
    onClick={() => {
      updateSellerStatus(sellers.indexOf(selectedSeller), "Approved");
      setSelectedSeller({
        ...selectedSeller,
        status: "Approved"
      });
    }}
  >
    APPROVE SELLER
  </button>

  <button
    className="reject-btn"
    onClick={() => {
      updateSellerStatus(sellers.indexOf(selectedSeller), "Rejected");
      setSelectedSeller({
        ...selectedSeller,
        status: "Rejected"
      });
    }}
  >
    REJECT SELLER
  </button>
</div>
    </div>
  </div>
)}
    </div>
  );
}

export default Admin;
