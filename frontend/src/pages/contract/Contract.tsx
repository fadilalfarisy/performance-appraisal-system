import { useNavigate, useParams } from "react-router-dom";
import { Table, Button, Result } from "antd";
import type { TableColumnsType } from "antd";
import { PlusOutlined, EditOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { ActionTable } from "../../components";
import {
  useDeleteContractMutation,
  useGetContractEmployeeQuery,
} from "../../state/api";
import { dateFormat } from "../../utils/handling";

interface DataType {
  id: number;
  start_contract: string;
  end_contract: string;
}

export const Contract = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: initialValueContract,
    isSuccess,
    isError,
  } = useGetContractEmployeeQuery(id);
  const [deleteContract] = useDeleteContractMutation();

  const columns: TableColumnsType<DataType> = [
    {
      title: "No",
      width: "1%",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Start Contract",
      dataIndex: "start_contract",
      width: "5%",
      render: (record) => {
        const formatedDate = dayjs(record).format(dateFormat);
        return `${formatedDate}`;
      },
    },
    {
      title: "End Contract",
      dataIndex: "end_contract",
      width: "5%",
      render: (record) => {
        const formatedDate = dayjs(record).format(dateFormat);
        return `${formatedDate}`;
      },
    },
    {
      title: "Action",
      dataIndex: "id",
      key: "id",
      width: "1%",
      fixed: "right",
      render: (value, _, index) =>
        index != 0 ? (
          <ActionTable
            linkEditButton={`/dashboard/employee/contract/${value}`}
            id={value}
            deleteFunction={deleteContract}
          />
        ) : (
          <Button
            size={"small"}
            icon={<EditOutlined />}
            onClick={() => {
              navigate(`/dashboard/employee/contract/${value}`);
            }}
          />
        ),
    },
  ];

  if (isError) {
    return (
      <Result
        status="error"
        title="Something Error"
        subTitle="Oops, Your can't access this page."
      />
    );
  }

  if (isSuccess) {
    return (
      <>
        <Table<DataType>
          columns={columns}
          dataSource={initialValueContract}
          scroll={{ x: "max-content" }}
          rowKey="id"
          pagination={false}
          style={{
            marginBottom: "18px",
          }}
        />

        <Button
          block
          color="default"
          variant="dashed"
          icon={<PlusOutlined />}
          onClick={() => navigate(`/dashboard/employee/contract/create/${id}`)}
        >
          Add Contract
        </Button>
      </>
    );
  }
};
