import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "c0141380cbea4e8c9e3ac59ccbe98bff",
  },
});
