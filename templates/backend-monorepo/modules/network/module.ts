import axios from "axios";

export async function get(url: string, config: object) {
  return await axios.get(url, config);
}

export async function post(url: string, data: object, config: object) {
  return await axios.post(url, data, config);
}
