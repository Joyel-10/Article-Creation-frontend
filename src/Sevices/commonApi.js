import axios from "axios"


export const commonApi = (httpRequest, url, reqBody) => {
    const reqconfig = {
        method: httpRequest,
        url: url,  
        data: reqBody
    };

    return axios(reqconfig)
        .then((res) => {
            return res;
        })
        .catch((err) => {
            return err;
        });
};
