import axios from "axios";
import { backOff } from "exponential-backoff";


export const appelSmartCityApi = async(method,path,{params={},body={},pathSegment})=> {
    let version = "v1";
    try {
        const jwt = localStorage.getItem("token");
        const reponse = await backOff(() =>
                axios({
                    method: method,
                    url: `http://localhost:3001/${version}/${path}${(pathSegment ? `/${encodeURIComponent(pathSegment)}` : '')}`,
                    params: params,
                    data: body,
                    headers: {
                        'Authorization': `Bearer ${jwt}`,
                    },
                    withCredentials:true
                }),
            {
                retry: (err) => {
                    return err.response && (err.response.status >= 500 && err.response.status < 600);
                },
                maxDelay: 15000,
                numOfAttempts: 5,
                startingDelay: 25,
                timeMultiple: 2,
            }
        )
        return reponse.data;
    } catch (err) {
        if (err.response && err.response.status === 401) {
            const adminString = localStorage.getItem("adminInfos");
            const admin = adminString ? JSON.parse(adminString) : null;

            if (admin) {
                try {
                    const res = await axios({
                        method: "post",
                        url: `http://localhost:3001/${version}/connexion/refresh`,
                        data: {id: admin.id, status: admin.status},
                        withCredentials: true
                    })
                    await localStorage.setItem("token", res.data);

                    const retryCall = await backOff(() =>
                            axios({
                                method: method,
                                url: `http://localhost:3001/${version}/${path}${(pathSegment ? `/${encodeURIComponent(pathSegment)}` : '')}`,
                                params: params,
                                data: body,
                                headers: {
                                    'Authorization': `Bearer ${res.data}`,
                                },
                                withCredentials:true
                            }),
                        {
                            retry: (err) => {
                                return err.response && (err.response.status >= 500 && err.response.status < 600);
                            },
                            maxDelay: 15000,
                            numOfAttempts: 5,
                            startingDelay: 25,
                            timeMultiple: 2,
                        }
                    )
                    return retryCall.data;
                } catch (err) {
                    console.error(err.response);
                    throw err;
                }
            }else{
                console.error("Echec de la récupération des infos admin");
                throw err;
            }

        }
        throw err;
    }
}

export const readData = async(path,pathSegment)=>{
    return await appelSmartCityApi('get',path,{pathSegment});
}

export const createData = async(path,body)=>{
    return await appelSmartCityApi('post',path,{body});
}

export const updateData = async(path,body)=>{
    await appelSmartCityApi('patch',path,{body});

}

export const deleteData = async(path,pathSegment)=>{
    await appelSmartCityApi('delete',path,{pathSegment});
}

export const searchData = async(path,params)=>{
    return await appelSmartCityApi('get',path,{params});
}