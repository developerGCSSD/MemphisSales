import axios from 'axios'
import SyncStorage from 'sync-storage'
axios.interceptors.request.use(
    async config => {
        const token = SyncStorage.get("userToken");
        if (token) config.headers.Authorization = `Bearer ${token}`;

        return config;
    },
    error => {
        return Promise.reject(error);
    },
);