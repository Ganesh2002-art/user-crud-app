const BASE_URL = "http://localhost:5000/users";

export const getUsers = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const createUser = async (user) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return res.json();
};

export const updateUser = async (id, user) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
};

export const deleteUser = async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
};
