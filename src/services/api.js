import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 8000
});

export async function getInstructors() {
  const response = await api.get("/users");
  return response.data;
}