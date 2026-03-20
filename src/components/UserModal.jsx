import React, { useEffect, useState } from "react";
import { Modal, Form, Input, Select, message, Button, Spin } from "antd";
import API from "../api/axios";

const UserModal = ({ open, onClose, refresh, editUser }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false); // Loading state for submit

  // Set form values when editing or reset for new user
  useEffect(() => {
    if (editUser) {
      form.setFieldsValue(editUser);
    } else {
      form.resetFields();
    }
  }, [editUser, form]);

  const handleSubmit = async () => {
    try {
      setLoading(true); // start loading
      const values = await form.validateFields();

      if (editUser) {
        await API.patch(`/users/${editUser.id}`, values);
        message.success("User updated successfully");
      } else {
        await API.post("/users", values);
        message.success("User added successfully");
      }

      refresh(); // refresh table
      onClose(); // close modal
    } catch (error) {
      message.error("Error saving user");
      console.error(error);
    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={editUser ? "Edit User" : "Add User"}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit} loading={loading}>
          {editUser ? "Update" : "Add"}
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: "Please enter name" }]}
        >
          <Input placeholder="Enter name" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Please enter email" },
            { type: "email", message: "Please enter a valid email" },
          ]}
        >
          <Input placeholder="Enter email" />
        </Form.Item>

        <Form.Item
          name="gender"
          label="Gender"
          rules={[{ required: true, message: "Please select gender" }]}
        >
          <Select placeholder="Select gender">
            <Select.Option value="Male">Male</Select.Option>
            <Select.Option value="Female">Female</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserModal;