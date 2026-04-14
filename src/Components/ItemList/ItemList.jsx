import React, { useContext, useState } from "react";
import { AppContext } from "../../Context/AppContext";
import { deleteItem } from "../../Service/ItemService";
import { toast } from "react-toastify";

function ItemList() {
  const { itemsData = [], setItemsData } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = itemsData.filter((item) =>
    item.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

 const removeItem = async (itemId) => {
  try {
    await deleteItem(itemId);

    setItemsData((prev) =>
      prev.filter((item) => item.itemId !== itemId)
    );

    toast.success("Item deleted successfully");
  } catch (error) {
    console.error(error);
    toast.error("Unable to delete the item");
  }
};

  return (
   <div
      className="item-list-container"
      style={{ height: "100vh", overflowY: "auto" }}
    >
      <div className="pe-2 row">
        <div className="input-group mb-2">
          <input
            type="text"
            placeholder="Search by keyword"
            className="form-control"
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
          <span className="input-group-text bg-warning">
            <i className="bi bi-search"></i>
          </span>
        </div>
      </div>

      <div className="row g-3 pe-2">
        {filteredItems.length === 0 ? (
          <p className="text-center text-light">No items found</p>
        ) : (
          filteredItems.map((item) => (
            <div className="col-12" key={item.itemId}>
              <div className="card p-3 bg-dark">
                <div className="d-flex align-items-center">
                  <div className="item-image me-3">
                    <img src={item.imgUrl} alt={item.name} />
                  </div>

                  <div className="flex-grow-1">
                    <h6 className="text-white">{item.name}</h6>
                    <p className="text-white mb-1">
                      Category: {item.categoryName}
                    </p>
                    <span className="badge rounded-pill text-bg-warning">
                      ₹{item.price}
                    </span>
                  </div>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeItem(item.itemId)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ItemList;