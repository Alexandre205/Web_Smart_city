import { Tabs } from "antd";
import { useState } from "react";
import TableAdaptor from "./TableAdaptor.jsx";
import { tabsDico } from "../utils/tabConfig";

export default function SelecteurDeTable(){
    const [activeTab,setActiveTab] = useState('utilisateur');
    const [load,setLoad] = useState({
        loaded:false,
        loading:true,
        error:false,
        errorMessage:''
    });
    return (
        <>
            <Tabs
                tabPosition="left"
                activeKey={activeTab}
                destroyOnHidden
                onChange={(tab)=>{
                  setLoad({
                    loaded:false,
                    loading:true,
                    error:false,
                    errorMessage:''
                });
                  setActiveTab(tab);
                }}
                items={Object.keys(tabsDico).map(key => ({
                    key: key,
                    label: key,
                    children:<TableAdaptor activeTab={activeTab} load={load} setLoad={setLoad}/>
                }))}
            />
            
        </>
    );
}