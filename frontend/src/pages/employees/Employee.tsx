import { useState, useEffect } from "react";
import { PlusOutlined, CloseOutlined, FilterOutlined } from "@ant-design/icons";
import type { TableColumnsType } from "antd";
import {
  Button,
  DatePicker,
  Input,
  Table,
  Select,
  Drawer,
  Flex,
  Form,
  Checkbox,
  Row,
  Col,
  Tag,
  Result,
} from "antd";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import { ActionTable, TitlePage } from "../../components";
import {
  useGetEmployeeQuery,
  useDeleteEmployeeMutation,
} from "../../state/api";
import { dateFormat, customDateTime } from "../../utils/handling";
import { option } from "../../constants/optionType";
import {
  role,
  colorByDepartment,
  colorByGender,
} from "../../constants/roleAccess";
import { useSelector } from "react-redux";
import { RootState } from "../../state/store";

dayjs.extend(isBetween);

interface DataType {
  NIP: string;
  full_name: string;
  birth_date: string;
  address: string;
  gender: string;
  position: string;
  department: string;
  end_contract: string;
}

type QueryType = {
  NIP: string;
  full_name: string;
  gender: string[];
  department: string[];
};

type FilterForm = {
  gender: string[];
  department: string[];
  filter_date: string[];
};

const initialValueQUery: QueryType = {
  NIP: "",
  full_name: "",
  gender: [],
  department: [],
};

export const Employee = () => {
  const [form] = Form.useForm();
  const auth = useSelector((state: RootState) => state.auth);

  const [open, setOpen] = useState(false);
  const [dataTable, setDataTable] = useState([]);
  const [searchCategory, setSearchCategory] = useState("NIP");
  const [querySearch, setQuerySearch] = useState<QueryType>(initialValueQUery);

  const navigate = useNavigate();

  const {
    data: initialValueEmployee,
    isSuccess,
    isError,
  } = useGetEmployeeQuery({});
  const [deleteEmployee] = useDeleteEmployeeMutation();

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  const handleChangeSearch = (value: string) => {
    switch (value) {
      case "NIP":
        setSearchCategory("NIP");
        break;
      case "full_name":
        setSearchCategory("full_name");
        break;
      default:
        setSearchCategory("NIP");
    }
  };

  const onSearch = (value: string) => {
    switch (searchCategory) {
      case "NIP":
        setQuerySearch({ ...querySearch, NIP: value, full_name: "" });
        break;
      case "full_name":
        setQuerySearch({ ...querySearch, full_name: value, NIP: "" });
        break;
      default:
        setQuerySearch({ ...querySearch, NIP: value, full_name: "" });
    }
  };

  const onFinishFilter = (values: FilterForm) => {
    if (values.filter_date != undefined) {
      const date = {
        start: customDateTime(values.filter_date[0]),
        end: customDateTime(values.filter_date[1]),
      };
      console.log(date);

      const tempDateTable = initialValueEmployee.filter((item: DataType) => {
        return dayjs(item.end_contract).isBetween(
          date.start,
          date.end,
          null,
          "[]"
        );
      });
      setDataTable(tempDateTable);
    } else {
      setDataTable(initialValueEmployee);
    }
    setQuerySearch({
      ...querySearch,
      gender: values.gender || [],
      department: values.department || [],
    });

    setOpen(false);
  };

  const onClearFilter = () => {
    form.resetFields();
    setQuerySearch({
      ...querySearch,
      gender: [],
      department: [],
    });
    setDataTable(initialValueEmployee);
    setOpen(false);
  };

  const selectBefore = (
    <Select
      defaultValue="NIP"
      onChange={handleChangeSearch}
      style={{ width: 90 }}
    >
      <Select.Option value="NIP">NIP</Select.Option>
      <Select.Option value="full_name">Name</Select.Option>
    </Select>
  );

  useEffect(() => {
    if (initialValueEmployee) {
      setDataTable(initialValueEmployee);
    }
  }, [initialValueEmployee]);

  const columns: TableColumnsType<DataType> = [
    {
      title: "NIP",
      dataIndex: "NIP",
      key: "NIP",
      filteredValue: [querySearch.NIP],
      sorter: (a, b) => a.NIP.localeCompare(b.NIP),
      onFilter: (value, record) =>
        record.NIP.toLowerCase().includes(String(value).toLowerCase()),
    },
    {
      title: "Name",
      dataIndex: "full_name",
      filteredValue: [querySearch.full_name],
      sorter: (a, b) => a.full_name.localeCompare(b.full_name),
      onFilter: (value, record) =>
        record.full_name.toLowerCase().includes(String(value).toLowerCase()),
    },
    {
      title: "Gender",
      dataIndex: "gender",
      width: "1%",
      filteredValue: querySearch.gender,
      onFilter: (value, record) => record.gender.includes(value as string),
      render: (value) => {
        const color = colorByGender(value);
        return <Tag color={color}>{value}</Tag>;
      },
    },
    {
      title: "Department",
      dataIndex: "department",
      width: "1%",
      filteredValue: querySearch.department,
      onFilter: (value, record) => record.department.includes(value as string),
      render: (value) => {
        const color = colorByDepartment(value);
        return <Tag color={color}>{value}</Tag>;
      },
    },
    {
      title: "End Contract",
      dataIndex: "end_contract",
      render: (value) => dayjs(value).format(dateFormat),
    },
    {
      title: "Action",
      dataIndex: "NIP",
      width: "1%",
      fixed: "right",
      hidden: !role.accessHumanResource.includes(auth.role),
      render: (value) => (
        <ActionTable
          linkEditButton={`/dashboard/employee/${value}`}
          id={value}
          deleteFunction={deleteEmployee}
        />
      ),
    },
  ];

  if (isError) {
    return (
      <Result
        status="error"
        title="403 Forbidden"
        subTitle="Oops, Your can't access this page."
      />
    );
  }

  if (isSuccess) {
    return (
      <>
        <TitlePage title="List Employee" description="Production department">
          {role.accessHumanResource.includes(auth.role) && (
            <Button
              type="primary"
              onClick={() => {
                navigate("/dashboard/employee/create");
              }}
              icon={<PlusOutlined />}
            >
              Add Employee
            </Button>
          )}
        </TitlePage>

        <Flex
          gap="middle"
          style={{ marginBottom: "24px" }}
          justify="space-between"
        >
          <Input.Search
            placeholder="Search"
            allowClear
            onSearch={onSearch}
            enterButton
            addonBefore={selectBefore}
            style={{ maxWidth: 500 }}
          />
          <Button
            color="primary"
            variant="outlined"
            htmlType="submit"
            icon={<FilterOutlined />}
            onClick={showDrawer}
          >
            Filter
          </Button>
        </Flex>
        <Drawer
          title="Filter"
          onClose={onClose}
          closable={false}
          open={open}
          extra={<CloseOutlined onClick={onClose} />}
        >
          <Form
            name="basic"
            onFinish={onFinishFilter}
            form={form}
            layout="vertical"
            autoComplete="off"
          >
            <Flex vertical>
              <Form.Item
                name={"filter_date"}
                label={
                  <span style={{ fontWeight: 600 }}>Range Date Contract</span>
                }
              >
                <DatePicker.RangePicker
                  format={dateFormat}
                ></DatePicker.RangePicker>
              </Form.Item>
              <Form.Item
                name={"gender"}
                label={<span style={{ fontWeight: 600 }}>Gender</span>}
              >
                <Checkbox.Group>
                  {option.gender.map((item: any, index: number) => (
                    <Checkbox key={index} value={item.value}>
                      {item.label}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </Form.Item>
              <Form.Item
                name={"department"}
                label={<span style={{ fontWeight: 600 }}>Department</span>}
              >
                <Checkbox.Group>
                  <Row>
                    {option.department.map((item: any, index: number) => (
                      <Col span={8} key={index}>
                        <Checkbox value={item.value}>{item.label}</Checkbox>
                      </Col>
                    ))}
                  </Row>
                </Checkbox.Group>
              </Form.Item>
              <Flex justify="end" gap={"middle"}>
                <Button onClick={onClearFilter}>Clear</Button>
                <Button type="primary" htmlType="submit">
                  Apply
                </Button>
              </Flex>
            </Flex>
          </Form>
        </Drawer>
        <Table<DataType>
          columns={columns}
          dataSource={dataTable}
          scroll={{ x: "max-content" }}
          rowKey="NIP"
        />
      </>
    );
  }
};
