export const loginUser = (email, password) => {
  const users = JSON.parse(localStorage.getItem("vaultUsers")) || [];

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) return false;

  const fakeToken = "vault_token_" + Date.now();
  localStorage.setItem("vaultToken", fakeToken);

  return true;
};

export const signupUser = (email, password) => {
  const users = JSON.parse(localStorage.getItem("vaultUsers")) || [];

  const existing = users.find((u) => u.email === email);
  if (existing) return false;

  users.push({ email, password });

  localStorage.setItem("vaultUsers", JSON.stringify(users));

  return true;
};

export const logoutUser = () => {
  localStorage.removeItem("vaultToken");
};

export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return token && token !== "undefined" && token !== null;
};
