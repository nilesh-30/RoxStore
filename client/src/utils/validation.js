// ---------- FIELD VALIDATORS ----------

// NAME: 20–60 chars
export const validateName = (name) => {
    if (!name || name.length < 20 || name.length > 60)
        return "Name must be 20–60 characters.";
};

// EMAIL
export const validateEmail = (email) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(email)) return "Invalid email format.";
};

// PASSWORD: 8-16 chars + uppercase + special char
export const validatePassword = (pwd) => {
    const pattern = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
    if (!pattern.test(pwd))
        return "Password must be 8–16 chars, include uppercase + special char.";
};

// ADDRESS: max 400 chars
export const validateAddress = (addr) => {
    if (addr.length > 400) return "Address cannot exceed 400 characters.";
};

// STORE NAME
export const validateStoreName = (name) => {
    if (!name || name.length < 3) return "Store name must be at least 3 characters.";
};

// ROLE
export const validateRole = (role) => {
    if (!["NORMAL", "OWNER", "ADMIN"].includes(role))
        return "Invalid user role.";
};
