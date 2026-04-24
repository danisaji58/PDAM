import axios from "axios";
import { getServerCookie } from "@/lib/server-cookies";
import { Data } from "@/type/GetMe";

type GetMeResponse = {
    status: boolean;
    message: string;
    data?: Data;
};

const GetMeApi = async (): Promise<GetMeResponse> => {
    try {
        const token = await getServerCookie("token");

        const response = await axios.get<GetMeResponse>(
            `${process.env.NEXT_PUBLIC_BASE_URL}/admins/me`,
            {
                headers: {
                    "Content-Type": "application/json",
                    "app-key": "eb04c49b6a01a15e4894d89a967ea3739eb80171",
                    authorization: `Bearer ${token}`,
                },
            }
        );  

        const data = response.data;
        return {
            status: true,
            message: "Get me successful",
            data: data.data,
        };

    } catch (error) {
        console.error("Error fetching user data:", error);
        return {
            status: false,
            message: "Get me failed",
            data: undefined,
        };
        // Jika ingin melempar error, gunakan: throw error;
    }
};

export default GetMeApi;