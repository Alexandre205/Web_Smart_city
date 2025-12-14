import { Button, Table, Popconfirm, Form } from "antd";
import { useEffect,useState } from "react";
import { tabsDico } from "../utils/tabConfig";
import { deleteData,searchData, updateData,createData } from "../utils/api.js";
import EditableCell from "./Editablecell.jsx";

const baseLimit = 5;

export default function TableAdaptor({activeTab,load,setLoad}){
    const [dataSource,setDataSource] = useState([]);
    const [columns,setColumns] = useState([]);
    const [editingKey,setEditingKey] = useState('');
    const [form] = Form.useForm();
    const [page,setPage] = useState(1);
    const [total,setTotal] = useState(0);
    const [limit,setLimit] = useState(baseLimit);

    function isEditing(record){
        return record[tabsDico[activeTab].keyColumn] === editingKey;
    }
    function cancel(){
        if(limit !== baseLimit){
            setLimit(baseLimit);
        }
        setEditingKey('');
    }
    const save = async (key)=>{
        try{
            const row = await form.validateFields();
            const newData = [...dataSource];
            const index = newData.findIndex(item=> key === item[tabsDico[activeTab].keyColumn]);
            if(newData[index][tabsDico[activeTab].keyColumn] && index > -1){
                const item = newData[index];
                newData.splice(index, 1, {
                    ...item,
                    ...row,
                });
                const newItem = newData[index];
                let bodyToSend= {};
                for(let i = 0;i<tabsDico[activeTab].columns.length;i++){
                    bodyToSend[tabsDico[activeTab].columnsToSend[i]] = newItem[tabsDico[activeTab].columns[i]];
                }
                await updateData(activeTab,{...bodyToSend});
                setDataSource(newData);
                setEditingKey('');
                setLimit(limit-1);
            }else{
                const newItem = {...row};
                let bodyToSend= {};
                for(let i = 0;i<tabsDico[activeTab].columns.length;i++){
                    bodyToSend[tabsDico[activeTab].columnsToSend[i]] = newItem[tabsDico[activeTab].columns[i]];
                }
                const response = await createData(activeTab,{...bodyToSend});
                newItem[tabsDico[activeTab].keyColumn] = response[tabsDico[activeTab].keyColumn];
                newData[index] = newItem;
                setDataSource(newData);
                setEditingKey('');
            }
        }catch(err){
            console.log(err.message)
        }
    }
    function edit(record){
        form.setFieldsValue({...record});
        setEditingKey(record[tabsDico[activeTab].keyColumn]);
    }
    const handleDelete = async (key)=>{
        try{
            await deleteData(activeTab,key);
            setDataSource(prevData => {
                return prevData.filter(item => item[tabsDico[activeTab].keyColumn] !== key);
            });
        }catch(err){
            console.error(err.message);
        }
    };
    const handleAdd = async ()=>{
        const newData = {}
        for(let champ of tabsDico[activeTab].columns){
            newData[champ] = undefined;
        }
        setLimit(limit+1);
        setDataSource([...dataSource,newData]);
        edit(newData);
    }
    //set les data
    useEffect(()=>{
        async function getData(){
            const offset = (page - 1) * limit;
            try{
                let response = await searchData(activeTab,{offset:offset,limit:limit,withCount:true});
                let data = response.data;
                if(tabsDico[activeTab].traitementData){
                    data = tabsDico[activeTab].traitementData(data);
                }
                setTotal(response.total);
                setDataSource(data);
            }catch(err){
                setTotal(0);
                setLoad({
                    loaded: true,
                    loading: false,
                    error: true,
                    errorMessage: err.message
                });
            }
        }
        getData();
    },[activeTab,page]);

    // set les colonnes
    useEffect(()=>{
        let cols = [];
        for(let col of tabsDico[activeTab].columns){
            const editable = col===tabsDico[activeTab].keyColumn?false:true
            cols.push({title: col,dataIndex: col,key: col,editable:editable});
        }
        cols.push({title:'update', dataIndex:'update', key:'update',editable:false,render: (_, record) => {
                const editable = isEditing(record);
                return editable ? (
                  <span>
                    <Button onClick={() => save(record[tabsDico[activeTab].keyColumn])}>
                      Save
                    </Button>
                    <Popconfirm title="Tout modification non sauvegardé sera perdu" onConfirm={cancel}>
                      <Button>Cancel</Button>
                    </Popconfirm>
                  </span>
                ) : (
                  <Button disabled={editingKey !== ''} onClick={() => edit(record)}>
                    Edit
                  </Button>
                );
        }});
        cols.push({title:'delete', dataIndex:'delete', key:'delete',editable:false,render:(text,record)=>{
            return <Popconfirm title="Supprimer ?" onConfirm={()=>handleDelete(record[tabsDico[activeTab].keyColumn])}><Button>Delete</Button></Popconfirm>
        }});
        const mergedColumns = cols.map(col => {
            if (!col.editable) {
                return col;
            }
            return {
                ...col,
                onCell: record => ({
                    record,
                    inputType: 'text',
                    dataIndex: col.dataIndex,
                    title: col.title,
                    editing: isEditing(record),
                }),
            };
        });
        setColumns(mergedColumns);
        setLoad({
            loaded: true,
            loading: false,
            error: false,
            errorMessage: ''
        });
    },[dataSource,editingKey]);

    if(load.loading === true){return(<p>Chargement en cours</p>)}
    if(load.error){return(<p>{load.errorMessage}</p>)}
    return (<div><h1>{activeTab}</h1>
        <Button onClick={()=>{handleAdd()}}> Ajouter </Button>
        <Form form={form}>
            <Table 
            components={{body:{cell:EditableCell}}} 
            rowKey={tabsDico[activeTab].keyColumn} 
            dataSource={dataSource} 
            columns={columns} 
            pagination={{
                current:page,
                pageSize:limit,
                total,
                onChange:(newPage)=>{setEditingKey(''),setPage(newPage)}
            }}></Table>
        </Form>
    </div>);
}