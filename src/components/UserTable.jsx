import React, { useEffect, useState } from "react";
import { Table, Button, Select, message, Spin, Input, Popconfirm } from "antd";
import API from "../api/axios";
import UserModal from "./UserModal";

const { Option } = Select;
const { Search } = Input;

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [genderFilter, setGenderFilter] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);

  // Fetch users from API
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await API.get("/users");
      // Only keep users that are not deleted
      const activeUsers = res.data.data.filter(user => !user.deleted);
      setUsers(activeUsers);
    } catch {
      message.error("Error fetching users");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle soft delete
  const handleDelete = async (id) => {
    try {
      await API.patch(`/users/${id}`, { deleted: true });
      message.success("User deleted");
      // Remove user from frontend instantly
      setUsers(prev => prev.filter(user => user.id !== id));
    } catch {
      message.error("Delete failed");
    }
  };

  // Filter users by gender + search text
  const filteredUsers = users
    .filter(user => genderFilter === "All" || user.gender === genderFilter)
    .filter(user =>
      user.name.toLowerCase().includes(searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(searchText.toLowerCase())
    );

  // Table columns
  const columns = [
    { 
      title: "Name", 
      dataIndex: "name", 
      sorter: (a, b) => a.name.localeCompare(b.name)
    },
    { 
      title: "Email", 
      dataIndex: "email", 
      sorter: (a, b) => a.email.localeCompare(b.email)
    },
    { title: "Gender", dataIndex: "gender" },
    {
      title: "Action",
      render: (_, record) => (
        <>
          <Button
            type="default"
            onClick={() => {
              setEditUser(record);
              setIsModalOpen(true);
            }}
            style={{ marginRight: 5 }}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this user?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </>
      )
    }
  ];

  return (
    <>
      <div style={{ marginBottom: 10, display: "flex", alignItems: "center" }}>
        <Button
          type="primary"
          onClick={() => {
            setEditUser(null);
            setIsModalOpen(true);
          }}
        >
          Add User
        </Button>

        <Select
          defaultValue="All"
          onChange={(value) => setGenderFilter(value)}
          style={{ width: 120, marginLeft: 10 }}
        >
          <Option value="All">All</Option>
          <Option value="Male">Male</Option>
          <Option value="Female">Female</Option>
        </Select>

        <Search
          placeholder="Search by name/email"
          onChange={e => setSearchText(e.target.value)}
          style={{ width: 250, marginLeft: 10 }}
          allowClear
        />
      </div>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <Spin size="large" />
        </div>
      ) : (
        <Table
          dataSource={filteredUsers}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          scroll={{ x: 600 }}
        />
      )}

      <UserModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        refresh={fetchUsers}
        editUser={editUser}
      />
    </>
  );
};

export default UserTable;