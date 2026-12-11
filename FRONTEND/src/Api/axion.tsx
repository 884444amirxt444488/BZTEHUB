import axios from "axios";

//https://gtvzcjwl-5198.euw.devtunnels.ms/api//
//http://localhost:5198/api//

const api = axios.create({
    baseURL: "https://gtvzcjwl-5198.euw.devtunnels.ms/api",
    withCredentials: true,
    timeout: 10000
});

api.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("AccessToken")

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`
        }

        return config;
    },
    (error) => {
        return Promise.reject(error)
    }
)

api.interceptors.response.use(
    (response) => response,
    async(error) => {

        const originalReq = error.config

        if (error.response?.status === 401 && !originalReq._retry) {
            originalReq._retry = true


            try {
                
                const getAccessToken = await axios.post("http://localhost:5198/api/Auth/RefreshToken", {}, {withCredentials: true})
                localStorage.setItem("AccessToken", getAccessToken.data?.accessToken)
                originalReq.headers.Authorization = `Bearer ${getAccessToken.data?.accessToken}`

                return api(originalReq)
            }
            catch (err) {
                localStorage.removeItem("AccessToken");

                return Promise.reject(err)
            }
        }
        return Promise.reject(error)
    }
)

export default api











