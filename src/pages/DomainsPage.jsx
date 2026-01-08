import { useState } from "react";
import { Button, message } from "antd";
import DomainTable from "../components/DomainTable";
import DomainDrawer from "../components/DomainDrawer";
import SearchFilter from "../components/SearchFilter";
import "./DomainsPage.css";

const DomainsPage = () => {
  const [open, setOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [filters, setFilters] = useState({ search: "", status: "" });

  return (
    <div className="domains-page">
      <div className="flex justify-between ">
        <SearchFilter onChange={setFilters} />
        <Button
          type="primary"
          onClick={() => setOpen(true)}
          style={{ marginTop: "16px" }}
        >
          Add Domain
        </Button>
      </div>

      <DomainTable
        filters={filters}
        onEdit={(record) => {
          setSelectedDomain(record);
          setOpen(true);
        }}
      />

      <DomainDrawer
        open={open}
        domain={selectedDomain}
        onClose={() => {
          setSelectedDomain(null);
          setOpen(false);
        }}
        onSuccess={() => message.success("Operation successful")}
      />
    </div>
  );
};

export default DomainsPage;
