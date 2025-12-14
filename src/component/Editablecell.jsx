import { Input,InputNumber,Form } from "antd";

export default function EditableCell({editing,dataIndex,title,inputType,record,index,children}){
  const inputNode = inputType === 'number' ? <InputNumber /> : <Input />;
  return (
    <td>
      {editing ? (
        <Form.Item
          name={dataIndex}
          style={{ margin: 0 }}
          rules={[
            {
              required: true,
              message: `Please Input ${title}!`,
            },
          ]}
        >
          {inputNode}
        </Form.Item>
      ) : (
        children
      )}
    </td>
  );
};