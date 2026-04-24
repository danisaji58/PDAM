import axios, { AxiosError } from "axios";
import { getServerCookie } from "@/lib/server-cookies";

type Service = {
    id: number;
    name: string;
    min_usage: number;
    max_usage: number;
    price: number;
};

type AddServiceResponse = {
    status: boolean;
    message: string;
    data?: Service;
};

const AddService = async (serviceData: {
    name: string;
    min_usage: number;
    max_usage: number;
    price: number;
}): Promise<AddServiceResponse> => {
    try {
        const token = await getServerCookie("token");

        const response = await axios.post<AddServiceResponse>(
            `${process.env.NEXT_PUBLIC_BASE_URL}/services`,
            serviceData,
            {
                headers: {
                    "Content-Type": "application/json",
                    "app-key": "eb04c49b6a01a15e4894d89a967ea3739eb80171",
                    authorization: `Bearer ${token}`,
                },
            }
        );

        return {
            status: true,
            message: response.data.message || "Service added successfully",
            data: response.data.data,
        };
    } catch (error: unknown) {
        console.error("Error adding service:", error);
        let message = "Failed to add service";
        if (error instanceof AxiosError && error.response?.data?.message) {
            message = error.response.data.message;
        }
        return {
            status: false,
            message,
        };
    }
};

export { AddService };
