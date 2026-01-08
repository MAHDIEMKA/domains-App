import { Table, Switch, Button, Popconfirm, Tooltip } from "antd";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import {
  useGetDomainsQuery,
  useDeleteDomainMutation,
} from "../app/api/domainApi";
import "./DomainTable.css";

const DomainTable = ({ filters, onEdit }) => {
  const { data = [], isLoading } = useGetDomainsQuery();
  const [deleteDomain] = useDeleteDomainMutation();

  const filteredData = data.filter((item) => {
    const matchSearch = item.domain
      .toLowerCase()
      .includes(filters.search.toLowerCase());
    const matchStatus = filters.status ? item.status === filters.status : true;
    return matchSearch && matchStatus;
  });

  return (
    <Table
      className="domain-table"
      loading={isLoading}
      dataSource={filteredData}
      rowKey="id"
      columns={[
        { title: "Domain", dataIndex: "domain" },
        { title: "Status", dataIndex: "status" },
        {
          title: "Active",
          render: (_, record) =>
            record.isActive ? (
              <Tooltip title="Active">
                <CheckCircleOutlined
                  style={{ color: "green", fontSize: "18px" }}
                />
              </Tooltip>
            ) : (
              <Tooltip title="Inactive">
                <CloseCircleOutlined
                  style={{ color: "red", fontSize: "18px" }}
                />
              </Tooltip>
            ),
        },
        {
          title: "Actions",
          render: (_, record) => (
            <div style={{ display: "flex", gap: "8px" }}>
              <Button
                size="small"
                onClick={() => onEdit(record)}
                type="primary"
              >
                Edit
              </Button>
              <Popconfirm
                title="Should it be deleted?"
                onConfirm={() => deleteDomain(record.id)}
                icon={null}
              >
                <Button size="small" danger>
                  Delete
                </Button>
              </Popconfirm>
            </div>
          ),
        },
      ]}
    />
  );
};

export default DomainTable;
