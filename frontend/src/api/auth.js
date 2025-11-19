import axiosClient from "./axiosClient";

export const loginUser = (data) => {
    return axiosClient.post('auth/login/', data);
};

export const registerUser = (data) => {
    return axiosClient.post('auth/register/', data);
}