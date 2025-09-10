import { useState } from "react";

const SearchModal = (props) => {
  console.log(props);
  const { isOpen, onClose } = props;
  // The dark background overlay. Clicking it will close the modal.
  return isOpen === false ? null : (
    <div className="search-modal-overlay" onClick={onClose}>
      {/* We use stopPropagation to prevent clicks inside the white box from closing it */}
      <div className="search-modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-content">
          <i class="fa-solid fa-magnifying-glass"></i>
          <span>Search</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search..."
            autoFocus /* Automatically focuses the input when it opens */
          />
          <button className="close-button" onClick={onClose}>
            &times;
          </button>
        </div>
      </div>
    </div>
  );
};
export default SearchModal;
