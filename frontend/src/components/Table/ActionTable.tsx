import { useNavigate } from "react-router-dom";
import { Space, Tooltip, Popconfirm, Button, message } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import type { PopconfirmProps } from "antd";
import { errorHandling } from "../../utils/handling";

type Props = {
  linkEditButton: string;
  id: number;
  deleteFunction: any;
};

export const ActionTable = ({ linkEditButton, id, deleteFunction }: Props) => {
  const navigate = useNavigate();

  const confirm: PopconfirmProps["onConfirm"] = async () => {
    try {
      await deleteFunction(id).unwrap();
      message.success("Record was deleted");
    } catch (error: any) {
      errorHandling(error);
    }
  };

  return (
    <Space>
      <Tooltip title="Edit">
        <Button
          size={"small"}
          icon={<EditOutlined />}
          onClick={() => {
            navigate(linkEditButton);
          }}
        />
      </Tooltip>
      <Tooltip title="Delete">
        <Popconfirm
          title="Delete Record"
          description="Are you sure to delete this record?"
          onConfirm={confirm}
          okText="Yes"
          cancelText="No"
        >
          <Button
            color="danger"
            variant="solid"
            size="small"
            icon={<DeleteOutlined />}
          />
        </Popconfirm>
      </Tooltip>
    </Space>
  );
};
