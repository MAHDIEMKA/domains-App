import { Drawer, Form, Input, Select, Switch, Button, message } from "antd";
import {
  useAddDomainMutation,
  useUpdateDomainMutation,
} from "../app/api/domainApi";
import { useEffect } from "react";
import "./DomainDrawer.css";

const DomainDrawer = ({ open, onClose, domain, onSuccess }) => {
  const [form] = Form.useForm();
  const [addDomain] = useAddDomainMutation();
  const [updateDomain] = useUpdateDomainMutation();

  useEffect(() => {
    if (domain) form.setFieldsValue(domain);
    else form.resetFields();
  }, [domain, form]);

  const onFinish = async (values) => {
    try {
      if (domain) {
        await updateDomain({ id: domain.id, body: values }).unwrap();
      } else {
        await addDomain({ ...values, createdDate: Date.now() }).unwrap();
      }
      onSuccess();
      onClose();
    } catch {
      message.error("Operation failed");
    }
  };

  return (
    <Drawer
      className="domain-drawer"
      title={domain ? "Edit Domain" : "Add Domain"}
      open={open}
      onClose={onClose}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ isActive: true }}
      >
        <Form.Item
          name="domain"
          label="Domain"
          rules={[
            { required: true, message: "Domain is required" },
            {
              pattern: /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/,
              message: "Please enter a valid domain or URL",
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="status" label="Status" rules={[{ required: true }]}>
          <Select
            options={[
              { value: "pending", label: "pending" },
              { value: "verified", label: "verified" },
              { value: "rejected", label: "rejected" },
            ]}
          />
        </Form.Item>
        <Form.Item name="isActive" label="Active" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>
          Submit
        </Button>
      </Form>
    </Drawer>
  );
};

export default DomainDrawer;
