import  Cookies  from "js-cookie";

export const getCookie = (key: string, plaintText: string) => {
    Cookies.set(key, plaintText, { expires: 1 });
}

export const storeCookie = (key: string, plaintText: string) => {
    Cookies.set(key, plaintText, { expires: 1 });
}

export const removeCookie = (key: string) => {
    Cookies.remove(key);
}

