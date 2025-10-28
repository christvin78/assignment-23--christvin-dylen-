"use client";

import { useState, useEffect } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  message,
  Typography,
  Space,
} from "antd";
import axios from "axios";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const API_URL = "https://course.summitglobal.id/students";

  // 🔹 Fetch all students
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      message.error("❌ Failed to fetch students!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 🔹 Add new student
  const handleSubmit = async (values) => {
    try {
      await axios.post(API_URL, values);
      message.success("✅ Student added successfully!");
      setOpen(false);
      form.resetFields();
      fetchStudents();
    } catch (err) {
      message.error("❌ Failed to save student!");
    }
  };

  // 🔹 Table Columns (tanpa actions)
  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "NIS (Student ID)", dataIndex: "nis", key: "nis" },
    { title: "Class", dataIndex: "class", key: "class" },
    { title: "Major", dataIndex: "major", key: "major" },
  ];

  return (
    <div className="students-container">
      <div className="header">
        <Space align="center">
          <Title level={2}>🎓 Student Management</Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              form.resetFields();
              setOpen(true);
            }}
          >
            Add Student
          </Button>
          <Button
            icon={<ReloadOutlined />}
            onClick={fetchStudents}
            loading={loading}
          >
            Refresh
          </Button>
        </Space>
      </div>

      <Table
        bordered
        loading={loading}
        dataSource={students}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 6 }}
        style={{ marginTop: 20 }}
      />

      <Modal
        title="Add New Student"
        open={open}
        onCancel={() => setOpen(false)}
        okText="Submit"
        onOk={() => form.submit()}
      >
        <Form layout="vertical" form={form} onFinish={handleSubmit}>
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please input student name!" }]}
          >
            <Input placeholder="Enter full name" />
          </Form.Item>

          <Form.Item
            label="NIS (Student ID)"
            name="nis"
            rules={[{ required: true, message: "Please input NIS!" }]}
          >
            <Input placeholder="Enter NIS" />
          </Form.Item>

          <Form.Item
            label="Class"
            name="class"
            rules={[{ required: true, message: "Please input class!" }]}
          >
            <Input placeholder="Enter class" />
          </Form.Item>

          <Form.Item
            label="Major"
            name="major"
            rules={[{ required: true, message: "Please input major!" }]}
          >
            <Input placeholder="Enter major" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}


