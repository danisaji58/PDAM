import axios from "axios";
import { getServerCookie } from "@/lib/server-cookies";

type Service = {
    id: number;
    name: string;
    min_usage: number;
    max_usage: number;
    price: number;
};

type GetServicesResponse = {
    status: boolean;
    message: string;
    data?: Service[];
};

const GetService = async (): Promise<GetServicesResponse> => {
    try {
        const token = await getServerCookie("token");

        const response = await axios.get<GetServicesResponse>(
            `${process.env.NEXT_PUBLIC_BASE_URL}/services`,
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
            message: "Get services successful",
            data: response.data.data,
        };
    } catch (error) {
        console.error("Error fetching services:", error);
        return {
            status: false,
            message: "Get services failed",
            data: undefined,
        };
    }
};

export default GetService;
