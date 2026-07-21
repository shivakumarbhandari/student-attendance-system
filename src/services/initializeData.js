export const initializeData = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.length === 0) {
    const defaultUsers = [
      {
        id: "U001",
        name: "System Admin",
        username: "admin",
        password: "admin123",
        role: "admin",
      },
    ];

    localStorage.setItem("users", JSON.stringify(defaultUsers));
    localStorage.setItem("classes", JSON.stringify([]));
    localStorage.setItem("sections", JSON.stringify([]));
    localStorage.setItem("teachers", JSON.stringify([]));
    localStorage.setItem("assignments", JSON.stringify([]));
    localStorage.setItem("students", JSON.stringify([]));
    localStorage.setItem("attendance", JSON.stringify([]));
  }
};