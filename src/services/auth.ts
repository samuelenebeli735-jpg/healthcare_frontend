export async function login(
  email: string,
  password: string
) {
  console.log(email);
  console.log(password);

  return {
    success: true,
    user: {
      id: 1,
      name: "Samuel Enebeli",
      email,
    },
  };
}

export async function logout() {
  return {
    success: true,
  };
}