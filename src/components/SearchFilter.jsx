import { Input, Select } from "antd";
import "./SearchFilter.css";

const SearchFilter = ({ onChange }) => {
  return (
    <div className="search-filter">
      <Input
        placeholder="Search domain"
        onChange={(e) =>
          onChange((prev) => ({ ...prev, search: e.target.value }))
        }
      />
      <Select
        className="w-full"
        style={{ backgroundColor: "rgba(134, 246, 162, 1)" }}
        placeholder="Status"
        allowClear
        onChange={(value) =>
          onChange((prev) => ({ ...prev, status: value || "" }))
        }
        options={[
          { value: "pending", label: "pending" },
          { value: "verified", label: "verified" },
          { value: "rejected", label: "rejected" },
        ]}
      />
    </div>
  );
};

export default SearchFilter;
