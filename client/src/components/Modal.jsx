const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <button className="modal-close-btn" onClick={onClose}>✖</button>
            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            >
                {children}
            </div>
        </div>
    );
};

export default Modal;
