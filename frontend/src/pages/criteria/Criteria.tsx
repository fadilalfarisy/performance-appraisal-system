import { EditOutlined } from "@ant-design/icons";
import type { TableColumnsType } from "antd";
import { Button, Table, Tooltip, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { TitlePage } from "../../components";
import { useGetCriteriaQuery } from "../../state/api";
import { role } from "../../constants/roleAccess";
import { indicator } from "../../constants/indicator";
import { useSelector } from "react-redux";
import { RootState } from "../../state/store";

const { Title } = Typography;

interface DataType {
  criteria_id: number;
  criteria: string;
  weight: number;
}

interface Indicator {
  id: number;
  description: string;
  score: number;
}

export const Criteria = () => {
  const auth = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  const { data } = useGetCriteriaQuery({});

  const columns: TableColumnsType<DataType> = [
    {
      title: "No",
      dataIndex: "criteria_id",
      width: "1%",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Criteria",
      dataIndex: "criteria",
      width: "3%",
      sorter: (a, b) => a.criteria.localeCompare(b.criteria),
      onFilter: (value, record) =>
        record.criteria.toLowerCase().includes(String(value).toLowerCase()),
    },
    {
      title: "Description",
      dataIndex: "description",
      width: "10%",
      onFilter: (value, record) =>
        record.criteria.toLowerCase().includes(String(value).toLowerCase()),
    },
    {
      title: "Type",
      dataIndex: "criteria_type",
      width: "3%",
      onFilter: (value, record) =>
        record.criteria.toLowerCase().includes(String(value).toLowerCase()),
    },
    {
      title: "Weight",
      dataIndex: "weight",
      width: "1%",
      render: (record) => `${record}%`,
    },
    {
      title: "Action",
      dataIndex: "criteria_id",
      width: "1%",
      fixed: "right",
      hidden: !role.accessHumanResourceManager.includes(auth.role),
      render: (record) => (
        <Tooltip title="Edit">
          <Button
            icon={<EditOutlined />}
            size="small"
            onClick={() => {
              navigate(`/dashboard/criteria/${record}`);
            }}
          />
        </Tooltip>
      ),
    },
  ];

  const columnsIndicator: TableColumnsType<Indicator> = [
    {
      title: "No",
      dataIndex: "id",
      key: "id",
      width: "1%",
    },
    {
      title: "Description",
      dataIndex: "description",
      width: "10%",
    },
    {
      title: "Score",
      dataIndex: "score",
      width: "5%",
    },
  ];

  return (
    <>
      <TitlePage title="List Criteria" description="Criteria assessment" />

      <Table<DataType>
        columns={columns}
        dataSource={data}
        scroll={{ x: "max-content" }}
        rowKey="criteria_id"
      />

      <Title level={5}>Quantity</Title>
      <Table
        columns={columnsIndicator}
        dataSource={indicator.quantity}
        scroll={{ x: "max-content" }}
        rowKey="id"
      />

      <Title level={5}>Quality</Title>
      <Table
        columns={columnsIndicator}
        dataSource={indicator.quality}
        scroll={{ x: "max-content" }}
        rowKey="id"
      />

      <Title level={5}>Running Instruction</Title>
      <Table
        columns={columnsIndicator}
        dataSource={indicator.runningInstruction}
        scroll={{ x: "max-content" }}
        rowKey="id"
      />

      <Title level={5}>Discipline</Title>
      <Table
        columns={columnsIndicator}
        dataSource={indicator.discipline}
        scroll={{ x: "max-content" }}
        rowKey="id"
      />

      <Title level={5}>Responsibility</Title>
      <Table
        columns={columnsIndicator}
        dataSource={indicator.responsibility}
        scroll={{ x: "max-content" }}
        rowKey="id"
      />

      <Title level={5}>Religiousity</Title>
      <Table
        columns={columnsIndicator}
        dataSource={indicator.religiousity}
        scroll={{ x: "max-content" }}
        rowKey="id"
      />
    </>
  );
};
